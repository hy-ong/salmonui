'use client';

// Field primitive. Every field component calls `useField`:
//
//   const field = useField({ value, inputRef, name, label, description,
//     errorMessage, invalid, validation, validateOn, required, disabled,
//     localeText, extraError, focusRef });
//   <div {...field.rootProps} className="salmon-field salmon-x">
//     <FieldLabel field={field}>{label}</FieldLabel>
//     <input {...field.inputProps} onBlur={field.onBlur} ref={inputRef} />
//     <FieldHelp field={field} description={description} errorMessage={errorMessage} />
//   </div>
//
// - Rules are the Data Grid vocabulary compiled by
//   `@salmonui/core/validation` once per `validation` identity;
//   built-in rules allocate nothing on success.
// - Native constraints (`required`, `minLength`, `pattern`, `type`, `min`,
//   `max`, `step`) are read from `inputRef.current.validity` and mapped to the
//   same messages; the first error is written back with `setCustomValidity`,
//   so `reportValidity()`, `requestSubmit()` and `:invalid` agree.
// - Errors are computed on every value change but shown only after the
//   first blur (`validateOn: 'blur'`), change or submit; a keystroke
//   re-renders only its own field, and only when the shown errors change.
// - The `schema` rule, custom (`validate`) rules (skipped for empty values)
//   and the `Form` `schema` run after the built-in rules pass, when errors
//   are shown and on submit; async ones set `validating` (`data-validating`).
//   A `Form` schema run started by another field (also when that field's own
//   rules fail) updates the schema error of a field whose own rules passed
//   (`schemaChanged`).
// - Server errors from `Form validationErrors` are shown until the value
//   changes.
// - `validation.warn` rules run with the others; their messages show as
//   warnings and never make the field invalid.
// - `useFormControl` (called by the component before this hook) connects the
//   value to a `Form` that holds its values; this hook only reads the value.
// - `extraError` is a component's own constraint (incomplete mask, number
//   out of range) evaluated after the rules.

import { FieldStateContext, type FieldState, type FieldStatus } from '@salmonui/core/internal/field/context';
import { fieldExtrasOf, type FormControlProps } from '@salmonui/core/internal/field/form-control';
import { LabelTooltip } from '@salmonui/core/internal/field/label-tooltip';
export { FieldStateContext, type FieldState };
import { createContext, use, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import {
  compileValidationRules,
  DEFAULT_VALIDATION_MESSAGES,
  formatValidationMessage as fill,
  NO_ERRORS,
  runFieldRules,
  type CompiledValidator,
  type FieldRulesResult,
  type FieldValidation,
  type FieldValidatorContext,
  type ValidationMessageText,
} from '@salmonui/core/validation';
import { useFormReset, formOf } from '@salmonui/core/internal/form';
import { LocaleContext, useLocaleText } from '@salmonui/core/internal/locale';
import { afterPress, FormContext, type FieldEntry, type FormContextValue, type ValidateOn, type ValidationErrors } from '@salmonui/core/internal/field/context';

/** Field size (a fixed metric set, not density). */
export type FieldSize = 'sm' | 'md' | 'lg';

/**
 * Validation strings, flat keys shared with the Data Grid `localeText`
 * (`validationRequired`, `validationMin`, ...; `{0}` / `{1}` are the rule
 * arguments). The length messages may be plural forms, chosen for the last
 * argument (`ValidationMessageText`).
 */
export type FieldValidationText = { readonly [K in keyof ValidationMessageText as `validation${Capitalize<K & string>}`]?: ValidationMessageText[K] };

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly validation?: FieldValidationText | undefined;
  }
}

type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export interface FieldOptions {
  /** The current value the rules check. */
  readonly value: unknown;
  /** The native element that carries the value (its validity is synced). */
  readonly inputRef: RefObject<Control | null>;
  /** What the `Form` `schema` checks when it differs from `value` (an empty group is `[]`, but `''` for the rules). */
  readonly formValue?: unknown;
  /** The element focused when the field is the first invalid one; default `inputRef`. */
  readonly focusRef?: RefObject<HTMLElement | null> | undefined;
  readonly id?: string | undefined;
  readonly name?: string | undefined;
  readonly validation?: FieldValidation | undefined;
  readonly validateOn?: ValidateOn | undefined;
  /** Forces the error state; `errorMessage` is the text. */
  readonly invalid?: boolean | undefined;
  readonly errorMessage?: ReactNode | ((ctx: { readonly errors: readonly string[] }) => ReactNode);
  readonly description?: ReactNode;
  /** Ids the caller passed for the control; the field's own come first. */
  readonly 'aria-describedby'?: string | undefined;
  readonly label?: ReactNode;
  readonly disabled?: boolean | undefined;
  readonly localeText?: FieldValidationText | undefined;
  /** Locale of the plural forms; default the nearest `LocaleProvider`'s, else `en-US`. */
  readonly locale?: string | undefined;
  /** The component's own constraint error, or null. */
  readonly extraError?: string | null | undefined;
  /** Shows errors immediately (no blur needed); used by controls without a blur model. */
  readonly revealOnChange?: boolean | undefined;
  /** Applies the component's normalization (TextField `trim`) on blur and before a form submit validates; returns the value the rules then check. */
  readonly commit?: (() => unknown) | undefined;
}

export function messagesOf(text: FieldValidationText | undefined): ValidationMessageText {
  let out: Record<string, unknown> | null = null;
  for (const key in DEFAULT_VALIDATION_MESSAGES) {
    const value = (text as Record<string, unknown> | undefined)?.[`validation${key[0]!.toUpperCase()}${key.slice(1)}`];
    if (value != null) (out ??= { ...DEFAULT_VALIDATION_MESSAGES })[key] = value;
  }
  return (out as ValidationMessageText | null) ?? DEFAULT_VALIDATION_MESSAGES;
}

/** Maps the native validity flags to the rule messages. */
export function nativeMessage(el: Control, m: ValidationMessageText, locale?: string): string {
  const v = el.validity;
  const input = el as HTMLInputElement;
  if (v.valueMissing) return m.required;
  if (v.badInput) return m.number;
  if (v.typeMismatch) return input.type === 'email' ? m.email : input.type === 'url' ? m.url : m.pattern;
  if (v.tooShort) return fill(m.minLength, input.minLength, undefined, locale);
  if (v.tooLong) return fill(m.maxLength, input.maxLength, undefined, locale);
  if (v.rangeUnderflow) return fill(m.min, input.min);
  if (v.rangeOverflow) return fill(m.max, input.max);
  if (v.patternMismatch || v.stepMismatch) return m.pattern;
  return el.validationMessage || m.validate;
}

const sameList = (a: unknown, b: unknown): boolean => Object.is(a, b) || (Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => sameList(v, b[i])));

function shallowEqual(a: object | undefined, b: object | undefined): boolean {
  if (!a || !b) return a === b;
  const ka = Object.keys(a);
  if (ka.length !== Object.keys(b).length) return false;
  for (const k of ka) {
    const x = (a as Record<string, unknown>)[k];
    const y = (b as Record<string, unknown>)[k];
    if (Object.is(x, y) || (k === 'warn' && x && y && shallowEqual(x, y))) continue;
    // `[argument, message]` pairs, `range` tuples and lists compare by element.
    if (!sameList(x, y)) return false;
  }
  return true;
}

/** The server errors of the field `name`, under the name it had when they arrived. */
const serverErrorsOf = (form: FormContextValue | null, name: string | undefined): { readonly from: ValidationErrors | undefined; readonly errors: readonly string[] } => {
  const from = form?.validationErrors;
  const key = name && from && form.values ? form.values.arrivedAs(name) : name;
  return { from, errors: [(key && from?.[key]) || NO_ERRORS].flat() };
};

const isPromise = <T,>(x: T | Promise<T>): x is Promise<T> => typeof (x as Promise<unknown> | null)?.then === 'function';

/** Runs `callback` once at the next user action: until then a value change belongs to the form reset that came before. */
export function onUserAction(callback: () => void): void {
  const types = ['pointerdown', 'keydown', 'input'] as const;
  const run = (): void => {
    for (const type of types) document.removeEventListener(type, run, true);
    callback();
  };
  for (const type of types) document.addEventListener(type, run, true);
}

export function useField(options: FieldOptions): FieldState {
  const form = use(FormContext);
  const base = useId();
  const inputId = options.id ?? `${base}input`;
  const labelId = `${base}label`;
  const descriptionId = `${base}description`;
  const errorId = `${base}error`;
  // The shared `validation` family: the component's text over the nearest LocaleProvider's.
  const text = useLocaleText('validation', options.localeText);
  const messages = useMemo(() => messagesOf(text), [text]);
  const locale = options.locale ?? use(LocaleContext)?.locale;
  // Inline rule objects (`validation={{ required: true }}`) keep their compiled form while shallow-equal.
  const [rules, setRules] = useState(options.validation);
  if (options.validation !== rules && !shallowEqual(options.validation, rules)) setRules(options.validation);
  // Compiled once per rules (and messages) identity.
  const compiled = useMemo<CompiledValidator | null>(() => (rules ? compileValidationRules(rules, messages, undefined, locale) : null), [rules, messages, locale]);
  const warnRules = rules?.warn;
  const warning = useMemo<CompiledValidator | null>(() => (warnRules ? compileValidationRules(warnRules, messages, undefined, locale) : null), [warnRules, messages, locale]);
  const validateOn = options.validateOn ?? form?.validateOn ?? 'blur';
  const [revealed, setRevealed] = useState(false);
  const [shown, setShown] = useState<readonly string[]>(NO_ERRORS);
  const [warned, setWarned] = useState<readonly string[]>(NO_ERRORS);
  const [validating, setValidating] = useState(false);
  // Read once per `validationErrors`: a `FormList` row that moves gets another name and takes its errors along.
  const [server, setServer] = useState(() => serverErrorsOf(form, options.name));
  if (server.from !== form?.validationErrors) setServer(serverErrorsOf(form, options.name));
  const dismissServer = (): void => setServer((prev) => (prev.errors.length ? { from: prev.from, errors: NO_ERRORS } : prev));

  const visible = options.disabled ? NO_ERRORS : revealed && shown.length ? shown : server.errors;
  const warnings = options.disabled || !revealed ? NO_ERRORS : warned;
  const status: FieldStatus = { errors: visible, warnings, validating };

  const latest = useRef({ options, compiled, warning, messages, locale, form, revealed, status });
  useLayoutEffect(() => {
    latest.current = { options, compiled, warning, messages, locale, form, revealed, status };
  });
  // The element holding the custom validity (a group's first enabled input may change).
  const carrier = useRef<Control | null>(null);
  const syncErrors = useRef<readonly string[]>(NO_ERRORS);
  const token = useRef(0);
  // The own rules passed in the last settled `runAll`, so the shown error is the `Form` schema's.
  const ownPassed = useRef(false);

  /** The messages came from `mark`: they stay on blur. */
  const marked = useRef(false);

  /** Built-in rules, native constraints and the component's own error; syncs `setCustomValidity`. */
  const runSync = (): readonly string[] => {
    const { options: o, compiled: c, messages: m, locale } = latest.current;
    let errors = c ? c.validate(o.value, null) : NO_ERRORS;
    if (errors.length === 0 && o.extraError) errors = [o.extraError];
    const el = o.inputRef.current;
    if (carrier.current !== el) {
      carrier.current?.setCustomValidity?.('');
      carrier.current = el;
    }
    // A custom control (`Field`) may be an element without constraint validation.
    if (el?.setCustomValidity) {
      el.setCustomValidity('');
      if (errors.length === 0 && el.willValidate && !el.validity.valid) errors = [nativeMessage(el, m, locale)];
      el.setCustomValidity(errors[0] ?? '');
    }
    syncErrors.current = errors;
    return errors;
  };

  const show = (errors: readonly string[]): void => setShown((prev) => (sameList(prev, errors) ? prev : errors));

  const context = (): FieldValidatorContext => {
    const { options: o, form: f } = latest.current;
    const owner = formOf(o.inputRef.current);
    return { name: o.name ?? '', formData: owner ? new FormData(owner) : null, isNew: false, getFieldValue: (name) => f?.values?.get(name) };
  };

  /** Sync rules, then the schema, custom rules and the form schema; reveals the outcome unless `quiet`. */
  const runAll = (quiet = false): readonly string[] | Promise<readonly string[]> => {
    const sync = runSync();
    const { options: o, compiled: c, warning: w, form: f } = latest.current;
    if (!quiet) marked.current = false;
    const id = quiet ? -1 : ++token.current;
    const el = o.inputRef.current;
    const name = o.name;
    if (!quiet) ownPassed.current = false;
    if (w && !quiet) {
      const warn = (r: { readonly errors: readonly string[] }): void => {
        if (id === token.current) setWarned((prev) => (sameList(prev, r.errors) ? prev : r.errors));
      };
      const found = runFieldRules(w, o.value, w.validate(o.value, null), context, null);
      if (isPromise(found)) void found.then(warn, () => undefined);
      else warn(found);
    } else if (!quiet) setWarned(NO_ERRORS);
    const settle = (r: FieldRulesResult): readonly string[] => {
      if (id === token.current) {
        ownPassed.current = r.ownPassed;
        setValidating(false);
        // The first message only: the native validity holds one.
        el?.setCustomValidity?.(r.errors[0] ?? '');
        syncErrors.current = r.errors;
        show(r.errors);
      }
      return r.errors;
    };
    const out = runFieldRules(c, o.value, sync, context, f && name ? () => f.schemaIssue(name) : null);
    if (!isPromise(out)) return settle(out);
    if (!quiet) setValidating(true);
    return out.then(settle, () => settle({ errors: [latest.current.messages.validate], ownPassed: false }));
  };

  // Value changes: keep validity in sync; update shown errors once revealed.
  const previous = useRef<{ value: unknown } | null>(null);
  const resetting = useRef(false);
  /** The next value change comes from the form (a reset, `setFieldsValue`): it reveals nothing. */
  const expectReset = (): void => {
    if (resetting.current) return;
    resetting.current = true;
    onUserAction(() => (resetting.current = false));
  };
  useEffect(() => {
    const first = previous.current === null;
    const changed = !first && !Object.is(previous.current!.value, options.value);
    previous.current = { value: options.value };
    // A value restored by a form reset (React 19 resets a form after its action) keeps server errors.
    const byForm = resetting.current;
    if (changed && !byForm) dismissServer();
    if (changed) resetting.current = false;
    if (changed && options.name) form?.valueChanged(options.name);
    const reveal = revealed || (changed && !byForm && (validateOn === 'change' || options.revealOnChange));
    if (!reveal || (marked.current && !changed)) {
      runSync();
      return;
    }
    if (!revealed) setRevealed(true);
    const wait = changed ? options.validation?.debounce : undefined;
    if (!wait) {
      void runAll();
      return;
    }
    runSync();
    const timer = setTimeout(() => void runAll(), wait);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.value, compiled, options.extraError, messages, locale]);

  // Native `invalid` events (reportValidity, requestSubmit) reveal the field.
  useEffect(() => {
    const el = options.inputRef.current;
    if (!el) return;
    const onInvalid = (event: Event): void => {
      if (latest.current.form) event.preventDefault();
      setRevealed(true);
      show(syncErrors.current.length ? syncErrors.current : el.validationMessage ? [el.validationMessage] : NO_ERRORS);
    };
    el.addEventListener('invalid', onInvalid);
    return () => el.removeEventListener('invalid', onInvalid);
  }, [options.inputRef]);

  /** Runs the component's `commit`; until the next render the rules check its value. */
  const commit = (): void => {
    const o = latest.current.options;
    if (o.commit) latest.current = { ...latest.current, options: { ...o, value: o.commit() } };
  };

  const hide = (): void => {
    token.current++;
    ownPassed.current = false;
    marked.current = false;
    setRevealed(false);
    setShown(NO_ERRORS);
    setWarned(NO_ERRORS);
    setValidating(false);
  };

  // Form registration.
  const registered = useRef<FieldEntry | null>(null);
  useEffect(() => {
    if (!form) return;
    const entry: FieldEntry = {
      name: () => latest.current.options.name ?? '',
      element: () => (latest.current.options.focusRef ?? latest.current.options.inputRef).current,
      value: () => latest.current.options.formValue ?? latest.current.options.value,
      commit,
      validate: (quiet) => {
        if (latest.current.options.disabled) return NO_ERRORS;
        if (!quiet) setRevealed(true);
        return runAll(quiet);
      },
      conceal: (edited) => {
        hide();
        expectReset();
        if (edited) dismissServer();
      },
      dependencies: () => latest.current.options.validation?.dependencies,
      revalidate: () => {
        if (latest.current.revealed && !latest.current.options.disabled) void runAll();
      },
      status: () => latest.current.status,
      mark: (errors, warnings) => {
        token.current++;
        ownPassed.current = false;
        marked.current = true;
        setRevealed(true);
        setValidating(false);
        if (errors) show(errors);
        if (warnings) setWarned(warnings);
      },
      schemaChanged: (issue) => {
        if (!ownPassed.current) return;
        const result = issue ? [issue] : NO_ERRORS;
        latest.current.options.inputRef.current?.setCustomValidity?.(result[0] ?? '');
        syncErrors.current = result;
        show(result);
      },
    };
    registered.current = entry;
    return form.register(entry);
  }, [form]);
  // Reported after the commit, so `status()` returns what is on the screen.
  const reported = useRef(false);
  useEffect(() => {
    if (reported.current && registered.current) form?.statusChanged(registered.current);
    reported.current = true;
    // The texts: the lists may be new arrays with the same messages.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible.join('\n'), warnings.join('\n'), validating]);

  useFormReset(options.inputRef, () => {
    hide();
    expectReset();
    // Native controls restore their defaults after the event.
    void Promise.resolve().then(runSync);
  });

  const onBlur = (): void => {
    commit();
    if (marked.current || (validateOn === 'submit' && !revealed)) return;
    afterPress(() => {
      setRevealed(true);
      void runAll();
    });
  };

  const invalid = options.invalid === true || visible.length > 0;
  const hasDescription = options.description != null && options.description !== false;
  const extras = fieldExtrasOf(options);
  const describedBy = cx(hasDescription && descriptionId, invalid && errorId, warnings.length > 0 && `${base}warning`, options['aria-describedby']) || undefined;
  return {
    inputId,
    labelId,
    descriptionId,
    errorId,
    errors: visible,
    invalid,
    validating,
    warnings,
    warningId: `${base}warning`,
    hasDescription,
    tooltip: extras.tooltip,
    inputProps: {
      id: inputId,
      'aria-describedby': describedBy,
      'aria-invalid': invalid ? true : undefined,
      'aria-errormessage': invalid ? errorId : undefined,
      'aria-required': compiled?.required || undefined,
    },
    rootProps: {
      'data-invalid': invalid ? '' : undefined,
      'data-disabled': options.disabled ? '' : undefined,
      'data-validating': validating ? '' : undefined,
      'data-warning': warnings.length ? '' : undefined,
      'data-valid': revealed && !invalid && !validating && !warnings.length && !options.disabled ? '' : undefined,
      'data-feedback': extras.hasFeedback ? '' : undefined,
    },
    onBlur,
    validate: () => runAll(),
    errorMessage: options.errorMessage,
  };
}

/** Props every Salmon field shares. */
export interface FieldCommonProps extends FormControlProps {
  readonly label?: ReactNode;
  readonly description?: ReactNode;
  /** Error text (or a function of the errors) shown while the field is invalid. */
  readonly errorMessage?: ReactNode | ((ctx: { readonly errors: readonly string[] }) => ReactNode);
  /** Forces the error state. */
  readonly invalid?: boolean | undefined;
  /** Rules in the Data Grid vocabulary. */
  readonly validation?: FieldValidation | undefined;
  /** When errors appear; default the `Form`'s, else `'blur'`. */
  readonly validateOn?: ValidateOn | undefined;
  /** Metric set. Default `'md'`. */
  readonly size?: FieldSize | undefined;
}

/** Width of the text-entry fields (TextField, TextArea, NumberField, MaskedField, ColorField) and of `Field`. */
export interface FieldWidthProps {
  /** Fills the inline size of the container (`data-full-width` on the root). Default `false`: as wide as the control's own size. */
  readonly fullWidth?: boolean | undefined;
}

/** `data-full-width` of a field root. */
export const fullWidthAttr = (fullWidth: boolean | undefined): '' | undefined => (fullWidth ? '' : undefined);

/** One message as text; several (`validateFirst: false`, `setFields`) one per line. */
export const messageList = (messages: readonly string[]): ReactNode => (messages.length < 2 ? (messages[0] ?? null) : messages.map((message, i) => <div key={i}>{message}</div>));

/** Text of the error part: `errorMessage` (node or function) or the errors. */
export function errorContent(field: FieldState): ReactNode {
  const custom = field.errorMessage;
  if (typeof custom === 'function') return custom({ errors: field.errors });
  if (custom != null && custom !== false) return custom;
  return messageList(field.errors);
}

/** `<label>` of a field; nothing without a label. */
export function FieldLabel({ field, children, className, as }: { readonly field: FieldState; readonly children: ReactNode; readonly className?: string | undefined; readonly as?: 'span' | 'div' | 'legend' | undefined }): ReactNode {
  if (children == null || children === false) return null;
  if (as) {
    // A caption of a control that is no native input: `aria-labelledby` points at it.
    const Tag = as;
    if (field.tooltip == null) {
      return (
        <Tag className={cx('salmon-field-label', className)} id={field.labelId}>
          {children}
        </Tag>
      );
    }
    return (
      <Tag className="salmon-field-label-row">
        <span className={cx('salmon-field-label', className)} id={field.labelId}>
          {children}
        </span>
        <LabelTooltip>{field.tooltip}</LabelTooltip>
      </Tag>
    );
  }
  const label = (
    <label className={cx('salmon-field-label', className)} id={field.labelId} htmlFor={field.inputId}>
      {children}
    </label>
  );
  // Outside the <label>: the hint is not part of the control's name.
  return field.tooltip == null ? (
    label
  ) : (
    <span className="salmon-field-label-row">
      {label}
      <LabelTooltip>{field.tooltip}</LabelTooltip>
    </span>
  );
}

/** Description, error and warning parts. The error and the warning render only while shown. */
export function FieldHelp({ field, description, classNames, error: showError = true }: { readonly field: FieldState; readonly description?: ReactNode; readonly error?: boolean; readonly classNames?: { readonly description?: string; readonly error?: string } | undefined }): ReactNode {
  const error = field.invalid ? errorContent(field) : null;
  return (
    <>
      {field.hasDescription ? (
        <div className={cx('salmon-field-description', classNames?.description)} id={field.descriptionId}>
          {description}
        </div>
      ) : null}
      {field.invalid && showError ? (
        <div className={cx('salmon-field-error', classNames?.error)} id={field.errorId}>
          {error}
        </div>
      ) : null}
      {field.warnings.length > 0 ? (
        <div className="salmon-field-warning" id={field.warningId}>
          {messageList(field.warnings)}
        </div>
      ) : null}
    </>
  );
}

/**
 * Required state of a control whose role takes no `aria-required` (a button,
 * a slider, an image): the required message (`validationRequired`) as a
 * hidden part added to the control's `aria-describedby`, left out while the
 * shown error already says it. Render `part` inside the field.
 */
export function useRequiredDescription(field: FieldState, required: boolean, localeText: FieldValidationText | undefined): { readonly describedBy: string | undefined; readonly part: ReactNode } {
  const id = `${useId()}required`;
  const text = useLocaleText('validation', localeText);
  const message = useMemo(() => messagesOf(text).required, [text]);
  const on = required && !field.errors.includes(message);
  return {
    describedBy: cx(on && id, field.inputProps['aria-describedby']) || undefined,
    part: on ? (
      <span id={id} hidden>
        {message}
      </span>
    ) : null,
  };
}

/** Joins class names, skipping empty ones. */
export function cx(...names: (string | false | null | undefined)[]): string {
  let out = '';
  for (const n of names) if (n) out = out ? `${out} ${n}` : n;
  return out;
}
