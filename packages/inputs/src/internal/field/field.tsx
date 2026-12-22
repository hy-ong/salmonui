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
// - `extraError` is a component's own constraint (incomplete mask, number
//   out of range) evaluated after the rules.

import { FieldStateContext, type FieldState } from '@salmonui/core/internal/field/context';
export { FieldStateContext, type FieldState };
import { createContext, use, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import {
  compileValidationRules,
  DEFAULT_VALIDATION_MESSAGES,
  firstMessage,
  formatValidationMessage as fill,
  NO_ERRORS,
  type CompiledValidator,
  type FieldValidation,
  type FieldValidatorContext,
  type ValidationMessageText,
} from '@salmonui/core/validation';
import { useFormReset, formOf } from '@salmonui/core/internal/form';
import { LocaleContext, useLocaleText } from '@salmonui/core/internal/locale';
import { afterPress, FormContext, type FieldEntry, type ValidateOn } from '@salmonui/core/internal/field/context';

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

function shallowEqual(a: object | undefined, b: object | undefined): boolean {
  if (!a || !b) return a === b;
  const ka = Object.keys(a);
  if (ka.length !== Object.keys(b).length) return false;
  for (const k of ka) {
    const x = (a as Record<string, unknown>)[k];
    const y = (b as Record<string, unknown>)[k];
    if (Object.is(x, y)) continue;
    // `[argument, message]` pairs and `range` tuples compare by element.
    if (!Array.isArray(x) || !Array.isArray(y) || x.length !== y.length || x.some((v, i) => !Object.is(v, y[i]))) return false;
  }
  return true;
}

// Shown errors hold at most one message (the first failing rule).
const same = (a: readonly string[], b: readonly string[]): boolean => a[0] === b[0];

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
  const validateOn = options.validateOn ?? form?.validateOn ?? 'blur';
  const [revealed, setRevealed] = useState(false);
  const [shown, setShown] = useState<readonly string[]>(NO_ERRORS);
  const [validating, setValidating] = useState(false);
  const [dismissed, setDismissed] = useState<object | null>(null);

  const latest = useRef({ options, compiled, messages, locale, form });
  useLayoutEffect(() => {
    latest.current = { options, compiled, messages, locale, form };
  });
  // The element holding the custom validity (a group's first enabled input may change).
  const carrier = useRef<Control | null>(null);
  const syncErrors = useRef<readonly string[]>(NO_ERRORS);
  const token = useRef(0);
  // The own rules passed in the last settled `runAll`, so the shown error is the `Form` schema's.
  const ownPassed = useRef(false);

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

  const show = (errors: readonly string[]): void => setShown((prev) => (same(prev, errors) ? prev : errors));

  /** Sync rules, then the schema, custom rules and the form schema; reveals the outcome. */
  const runAll = (): readonly string[] | Promise<readonly string[]> => {
    const errors = runSync();
    const { options: o, compiled: c, form: f } = latest.current;
    const id = ++token.current;
    let reached = false;
    ownPassed.current = false;
    const el = o.inputRef.current;
    const schema = c?.schema;
    const custom = c?.custom;
    const name = o.name;
    const out = errors.length
      ? null
      : firstMessage([
          schema && (() => schema(o.value)),
          custom && o.value != null && o.value !== '' && (() => {
            const owner = formOf(el);
            const ctx: FieldValidatorContext = { name: name ?? '', formData: owner ? new FormData(owner) : null, isNew: false };
            return custom(o.value, ctx, ctx) as string | null | PromiseLike<string | null>;
          }),
          f && name && (() => {
            reached = true;
            return f.schemaIssue(name);
          }),
        ]);
    // A failing own rule keeps its error; the form schema still runs for the other fields.
    const share = (): void => void (f && name && f.schemaIssue(name));
    if (out === null) {
      ownPassed.current = reached;
      if (errors.length) share();
      setValidating(false);
      show(errors);
      return errors;
    }
    const settle = (message: string | null): readonly string[] => {
      const result = message ? [message] : NO_ERRORS;
      if (id === token.current) {
        ownPassed.current = reached;
        if (message && !reached) share();
        setValidating(false);
        el?.setCustomValidity?.(result[0] ?? '');
        syncErrors.current = result;
        show(result);
      }
      return result;
    };
    if (typeof out !== 'string') {
      setValidating(true);
      return out.then(settle, () => settle(latest.current.messages.validate));
    }
    return settle(out);
  };

  // Value changes: keep validity in sync; update shown errors once revealed.
  const previous = useRef<{ value: unknown } | null>(null);
  const resetting = useRef(false);
  useEffect(() => {
    const first = previous.current === null;
    const changed = !first && !Object.is(previous.current!.value, options.value);
    previous.current = { value: options.value };
    // A value restored by a form reset (React 19 resets a form after its action) keeps server errors.
    if (changed && form?.validationErrors && !resetting.current) setDismissed(form.validationErrors);
    if (changed) resetting.current = false;
    const reveal = revealed || (changed && (validateOn === 'change' || options.revealOnChange));
    if (reveal) {
      if (!revealed) setRevealed(true);
      void runAll();
    } else runSync();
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

  // Form registration.
  useEffect(() => {
    if (!form) return;
    const entry: FieldEntry = {
      name: () => latest.current.options.name ?? '',
      element: () => (latest.current.options.focusRef ?? latest.current.options.inputRef).current,
      value: () => latest.current.options.formValue ?? latest.current.options.value,
      commit,
      validate: () => {
        if (latest.current.options.disabled) return NO_ERRORS;
        setRevealed(true);
        return runAll();
      },
      conceal: () => {
        ownPassed.current = false;
        setRevealed(false);
        setShown(NO_ERRORS);
      },
      schemaChanged: (issue) => {
        if (!ownPassed.current) return;
        const result = issue ? [issue] : NO_ERRORS;
        latest.current.options.inputRef.current?.setCustomValidity?.(result[0] ?? '');
        syncErrors.current = result;
        show(result);
      },
    };
    return form.register(entry);
  }, [form]);

  useFormReset(options.inputRef, () => {
    token.current++;
    ownPassed.current = false;
    resetting.current = true;
    onUserAction(() => (resetting.current = false));
    setRevealed(false);
    setShown(NO_ERRORS);
    setValidating(false);
    // Native controls restore their defaults after the event.
    void Promise.resolve().then(runSync);
  });

  const onBlur = (): void => {
    commit();
    if (validateOn === 'submit' && !revealed) return;
    afterPress(() => {
      setRevealed(true);
      void runAll();
    });
  };

  const server = options.name && form?.validationErrors && dismissed !== form.validationErrors ? form.validationErrors[options.name] : undefined;
  const serverErrors: readonly string[] = server ? [server].flat() : NO_ERRORS;
  const visible = options.disabled ? NO_ERRORS : revealed && shown.length ? shown : serverErrors;
  const invalid = options.invalid === true || visible.length > 0;
  const hasDescription = options.description != null && options.description !== false;
  const describedBy = cx(hasDescription && descriptionId, invalid && errorId, options['aria-describedby']) || undefined;
  return {
    inputId,
    labelId,
    descriptionId,
    errorId,
    errors: visible,
    invalid,
    validating,
    hasDescription,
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
    },
    onBlur,
    validate: runAll,
    errorMessage: options.errorMessage,
  };
}

/** Props every Salmon field shares. */
export interface FieldCommonProps {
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

/** Text of the error part: `errorMessage` (node or function) or the first error. */
export function errorContent(field: FieldState): ReactNode {
  const custom = field.errorMessage;
  if (typeof custom === 'function') return custom({ errors: field.errors });
  if (custom != null && custom !== false) return custom;
  return field.errors[0] ?? null;
}

/** `<label>` of a field; nothing without a label. */
export function FieldLabel({ field, children, className }: { readonly field: FieldState; readonly children: ReactNode; readonly className?: string | undefined }): ReactNode {
  if (children == null || children === false) return null;
  return (
    <label className={cx('salmon-field-label', className)} id={field.labelId} htmlFor={field.inputId}>
      {children}
    </label>
  );
}

/** Description and error parts. The error renders only while shown. */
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
