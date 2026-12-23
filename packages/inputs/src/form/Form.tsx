'use client';

import { use, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type SubmitEvent, type FormHTMLAttributes, type ReactNode, type Ref } from 'react';
import { afterPress, FormContext, type FieldEntry, type FormContextValue, type FormFieldSize, type FormFieldView, type ValidateOn, type ValidationBehavior, type ValidationErrors } from '@salmonui/core/internal/field/context';
import { NO_VIEW } from '@salmonui/core/internal/field/form-field';
import { isWithin, setPath } from '@salmonui/core/internal/field/path';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { LocaleContext, useLocaleText } from '@salmonui/core/internal/locale';
import { compileValidationRules, NO_ERRORS, runFieldRules, type ColumnValidation, type FieldRulesResult, type FieldValidatorContext, type StandardSchemaV1 } from '@salmonui/core/validation';
import { cx, messagesOf, onUserAction } from '../internal/field/field.js';
import { ProviderContext } from './FormProvider.js';
import { FormSection } from './FormSection.js';
import { FormStore, revealElement, storeOf } from './store.js';
import type { FieldData, FieldErrors, FormInstance, FormPartial, FormScrollOptions } from './types.js';

/** `onBeforeValidate` event: `preventDefault()` skips client validation for this submit. */
export interface FormValidateEvent {
  readonly form: HTMLFormElement;
  readonly defaultPrevented: boolean;
  preventDefault(): void;
}

/** `onValidate` result: errors keyed by field `name`. */
export interface FormValidationResult {
  readonly valid: boolean;
  readonly errors: Readonly<Record<string, readonly string[]>>;
}

/** `onFinishFailed` event. */
export interface FormFailure<Values extends object = Record<string, unknown>> {
  readonly values: Values;
  readonly errorFields: readonly FieldErrors[];
}

export interface FormProps<Values extends object = Record<string, unknown>> extends Omit<FormHTMLAttributes<HTMLFormElement>, 'action'> {
  /**
   * The instance of `useForm()`. With it, `initialValues`, `onFinish`,
   * `onFinishFailed`, `onValuesChange` or `onFieldsChange` the form holds the
   * values of its named fields; otherwise each field holds its own.
   */
  readonly form?: FormInstance<Values> | undefined;
  /** Values of the fields on mount and after a reset, by name path. They win over a field's `defaultValue`. */
  readonly initialValues?: FormPartial<Values> | undefined;
  /** `false` drops the value of a field when it unmounts; a field's own `preserve` wins. Default `true`. */
  readonly preserve?: boolean | undefined;
  /** A submit passed validation. Without `action` the native submission is prevented. */
  readonly onFinish?: ((values: Values) => void) | undefined;
  readonly onFinishFailed?: ((failure: FormFailure<Values>) => void) | undefined;
  /** The user changed a field: the changed value under its path, and all values. */
  readonly onValuesChange?: ((changed: FormPartial<Values>, values: Values) => void) | undefined;
  /** The value or the shown messages of fields changed. */
  readonly onFieldsChange?: ((changed: readonly FieldData[], all: readonly FieldData[]) => void) | undefined;
  /** Lays the fields out (`@salmonui/inputs/form/styles.css`). Default: none, the children are placed by the application. */
  readonly layout?: 'horizontal' | 'vertical' | 'inline' | undefined;
  /** Width of the label column with `layout="horizontal"` (a number is px). Default: the longest label. */
  readonly labelWidth?: number | string | undefined;
  /** Alignment in the label column. Default `'end'`. */
  readonly labelAlign?: 'start' | 'end' | undefined;
  /** A colon after the labels with `layout="horizontal"`. Default `true`. */
  readonly colon?: boolean | undefined;
  /** Size of every field inside without its own `size`. */
  readonly size?: FormFieldSize | undefined;
  /** Disables every field inside without its own `disabled`. */
  readonly disabled?: boolean | undefined;
  /** After an invalid submit: `false` neither scrolls nor focuses; `true` or options scroll. Default: the first invalid field takes the focus. */
  readonly scrollToFirstError?: boolean | FormScrollOptions | undefined;
  readonly children?: ReactNode;
  readonly ref?: Ref<HTMLFormElement> | undefined;
  /** A URL or a React 19 action (`useActionState`). */
  readonly action?: string | ((formData: FormData) => void | Promise<void>) | undefined;
  /** `'native'` (default) blocks an invalid submit and focuses the first invalid field; `'aria'` marks fields and submits. */
  readonly validationBehavior?: ValidationBehavior | undefined;
  /** Default `validateOn` of the fields inside. Default `'blur'`. */
  readonly validateOn?: ValidateOn | undefined;
  /** Server errors keyed by field `name`, shown until the field's value changes. */
  readonly validationErrors?: ValidationErrors | undefined;
  readonly onBeforeValidate?: ((event: FormValidateEvent) => void) | undefined;
  readonly onValidate?: ((result: FormValidationResult) => void) | undefined;
  /**
   * Marks the label of every required field inside with a decorative
   * asterisk (`@salmonui/inputs/form/styles.css`); the requirement itself is
   * announced from `required` / `aria-required`. A `Field` opts out with
   * `requiredMark={false}`. `{ optional: '(optional)' }` marks the other
   * fields with that text instead. Default `true`.
   */
  readonly requiredMark?: boolean | { readonly optional: string } | undefined;
  /**
   * A Standard Schema (Zod, Valibot, ArkType, ...) of the whole form: it
   * checks the values of the named fields (`a.b` as `{ a: { b } }`,
   * multi-value fields as arrays) when a field validates and on submit. An
   * issue shows on the field its `path` names, or the nearest one above;
   * issues without a path or for other names show nowhere but still block the
   * submit (`onValidate` lists them under their path, `''` without one). May
   * be async.
   */
  readonly schema?: StandardSchemaV1 | undefined;
}

const isPromise = <T,>(x: T | Promise<T>): x is Promise<T> => typeof (x as Promise<unknown> | null)?.then === 'function';

const sameTexts = (a: readonly string[], b: readonly string[]): boolean => a === b || (a.length === b.length && a.every((text, i) => text === b[i]));
const errorFields = (errors: Readonly<Record<string, readonly string[]>>): readonly FieldErrors[] => Object.entries(errors).map(([name, list]) => ({ name, errors: list }));

/** The `Form` `schema` issues: the first message per field name, and the other ones (keyed by path key, `''` without a path). */
interface SchemaRun {
  readonly byName: ReadonlyMap<string, string>;
  readonly other: Readonly<Record<string, readonly string[]>>;
}

/**
 * A native `<form>` that validates its Salmon fields on submit. Native submission, `FormData`, `useFormStatus` and React 19
 * actions work unchanged; with `form`, `initialValues` or `onFinish` it also
 * holds the fields' values. `ref` is the `<form>`.
 */
export function Form<Values extends object = Record<string, unknown>>(props: FormProps<Values>): ReactNode {
  const {
    children,
    ref,
    validationBehavior = 'native',
    validateOn,
    validationErrors,
    onBeforeValidate: _onBeforeValidate,
    onValidate: _onValidate,
    onSubmit,
    onReset,
    noValidate,
    action,
    requiredMark = true,
    schema: _schema,
    form: instance,
    initialValues,
    preserve: _preserve,
    onFinish,
    onFinishFailed,
    onValuesChange,
    onFieldsChange,
    layout,
    labelWidth,
    labelAlign = 'end',
    colon = true,
    size,
    disabled,
    scrollToFirstError: _scrollToFirstError,
    className,
    style,
    ...rest
  } = props;
  const provider = use(ProviderContext);
  const name = rest.name;
  // Which mode a form is in is fixed when it mounts.
  const [managed] = useState(() => Boolean(instance || initialValues || onFinish || onFinishFailed || onValuesChange || onFieldsChange || (provider && name)));
  const [own] = useState(() => (managed && !instance ? new FormStore() : undefined));
  const store = instance ? storeOf(instance) : own;
  useState(() => store?.init(initialValues as object | undefined));
  const entries = useRef(new Set<FieldEntry>());
  const node = useRef<HTMLFormElement | null>(null);
  const setRef = useMergedRef(ref, node);
  // Set while a submit replays after async rules settled.
  const replay = useRef<{ readonly valid: boolean } | null>(null);
  // The schema run shared by every field during one submit.
  const submitRun = useRef<SchemaRun | Promise<SchemaRun> | null>(null);
  // Numbers the schema runs a field starts: only the latest one updates the other fields.
  const schemaSeq = useRef(0);
  const latest = useRef(props);
  useLayoutEffect(() => {
    latest.current = props;
  });
  // Fields validated through `attach` (Select, Combobox, the pickers): their display updates.
  const attached = useRef(new Set<() => void>());
  const text = useLocaleText('validation', undefined);
  const messages = useMemo(() => messagesOf(text), [text]);
  const locale = use(LocaleContext)?.locale;
  const { context, runSchema } = useMemo(() => {
    store?.receive(validationErrors);
    const register = (entry: FieldEntry): (() => void) => {
      entries.current.add(entry);
      return () => void entries.current.delete(entry);
    };
    /** Runs the form `schema` on the named fields' values; null without a schema. */
    const runSchema = (): SchemaRun | Promise<SchemaRun> | null => {
      const schema = latest.current.schema;
      if (!schema) return null;
      const names = new Set<string>();
      let values: object = {};
      for (const entry of entries.current) {
        const name = entry.name();
        if (!name) continue;
        names.add(name);
        if (!store) values = setPath(values, name, entry.value());
      }
      if (store) values = store.fieldsValue();
      const failed: SchemaRun = { byName: new Map(), other: { '': [messages.validate] } };
      const map = (result: StandardSchemaV1.Result<unknown>): SchemaRun => {
        const byName = new Map<string, string>();
        const other: Record<string, string[]> = {};
        for (const issue of result.issues ?? []) {
          const path = (issue.path ?? []).map((part) => String(typeof part === 'object' && part !== null ? part.key : part));
          const message = issue.message || messages.validate;
          const key = path.join('.');
          while (path.length && !names.has(path.join('.'))) path.pop();
          const name = path.join('.');
          if (!name) (other[key] ??= []).push(message);
          else if (!byName.has(name)) byName.set(name, message);
        }
        return { byName, other };
      };
      let out: StandardSchemaV1.Result<unknown> | Promise<StandardSchemaV1.Result<unknown>>;
      try {
        out = schema['~standard'].validate(values);
      } catch {
        return failed;
      }
      return isPromise(out) ? Promise.resolve(out).then(map, () => failed) : map(out);
    };
    const schemaIssue = (name: string): string | null | Promise<string | null> => {
      if (!name) return null;
      const shared = submitRun.current;
      // A submit validates every field with one run.
      if (shared) return isPromise(shared) ? shared.then((r) => r.byName.get(name) ?? null) : (shared.byName.get(name) ?? null);
      const run = runSchema();
      if (!run) return null;
      const seq = ++schemaSeq.current;
      const apply = (r: SchemaRun): string | null => {
        // The value of `name` may add or clear issues of the other fields (cross-field rules).
        if (seq === schemaSeq.current) {
          for (const entry of entries.current) {
            const other = entry.name();
            if (other && other !== name) entry.schemaChanged?.(r.byName.get(other) ?? null);
          }
        }
        return r.byName.get(name) ?? null;
      };
      return isPromise(run) ? run.then(apply) : apply(run);
    };
    /** Every rule of an attached field with the form's messages (as the inputs field primitive runs them). */
    const check = (rules: ColumnValidation<FieldValidatorContext, FieldValidatorContext> | undefined, value: unknown, name: string, issue: (() => string | null | Promise<string | null>) | null): FieldRulesResult | Promise<FieldRulesResult> => {
      const v = Array.isArray(value) && !value.length ? null : value;
      const compiled = rules ? compileValidationRules(rules, messages, false, locale) : null;
      const context = (): FieldValidatorContext => ({ name, formData: node.current ? new FormData(node.current) : null, isNew: false, getFieldValue: (other) => store?.get(other) });
      return runFieldRules(compiled, v, compiled ? compiled.validate(v, null) : NO_ERRORS, context, issue);
    };
    const value: FormContextValue = {
      validationBehavior,
      validateOn,
      validationErrors,
      register,
      schemaIssue,
      values: store,
      size,
      disabled,
      valueChanged: (name) => {
        for (const entry of entries.current) if (entry.name() !== name && entry.dependencies()?.some((other) => isWithin(name, other) || isWithin(other, name))) entry.revalidate();
      },
      statusChanged: (entry) => {
        const name = entry.name();
        if (!store || !name) return;
        store.emit();
        store.host?.fieldsChanged([name]);
      },
      attach: (field) => {
        let revealed = false;
        let resetting = false;
        let validating = false;
        // The messages came from `setFields`: they stay on blur.
        let marked = false;
        let token = 0;
        let rules = NO_ERRORS;
        let warned = NO_ERRORS;
        // The server errors of the name the field had when they arrived: a `FormList` row that moves takes them along.
        let serverFrom: object | undefined;
        let server = NO_ERRORS;
        const dismiss = (): void => {
          serverFrom = latest.current.validationErrors;
          server = NO_ERRORS;
        };
        let timer: ReturnType<typeof setTimeout> | undefined;
        // What the component shows; null until the first update, which always reaches it.
        let shown: FormFieldView | null = null;
        // The field's own rules passed in its last settled run, so its error is the form schema's.
        let ownPassed = false;
        const update = (): void => {
          const all = latest.current.validationErrors;
          if (all !== serverFrom) {
            serverFrom = all;
            const name = field.name && store ? store.arrivedAs(field.name) : field.name;
            server = [(name && all?.[name]) || NO_ERRORS].flat();
          }
          const errors = field.disabled ? NO_ERRORS : revealed && rules.length ? rules : server;
          const warnings = revealed && !field.disabled ? warned : NO_ERRORS;
          const valid = revealed && !field.disabled && !validating && !errors.length && !warnings.length;
          if (shown && sameTexts(errors, shown.errors) && sameTexts(warnings, shown.warnings) && validating === shown.validating && valid === shown.valid) return;
          const first = !shown;
          shown = { errors, warnings, validating, valid };
          field.show(shown);
          if (!first) value.statusChanged(entry);
        };
        const run = (quiet = false): readonly string[] | Promise<readonly string[]> => {
          if (field.disabled) return NO_ERRORS;
          clearTimeout(timer);
          const name = field.name ?? '';
          const id = quiet ? -1 : ++token;
          if (!quiet) {
            marked = false;
            ownPassed = false;
            const warn = field.validation?.warn;
            const found = warn ? check(warn, field.value, name, null) : null;
            const keep = (r: FieldRulesResult): void => {
              if (id !== token) return;
              warned = r.errors;
              update();
            };
            if (!found) warned = NO_ERRORS;
            else if (isPromise(found)) void found.then(keep, () => undefined);
            else warned = found.errors;
          }
          const settle = (r: FieldRulesResult): readonly string[] => {
            if (id === token) {
              revealed = true;
              validating = false;
              rules = r.errors;
              ownPassed = r.ownPassed;
              update();
            }
            return r.errors;
          };
          const out = check(field.validation, field.value, name, () => schemaIssue(name));
          if (!isPromise(out)) return settle(out);
          if (!quiet) {
            validating = true;
            update();
          }
          return out.then(settle, () => settle({ errors: [messages.validate], ownPassed: false }));
        };
        field.changed = () => {
          const byForm = resetting;
          // A value restored by a form reset (React 19 resets a form after its action) keeps server errors.
          if (!byForm) dismiss();
          resetting = false;
          if (field.name) value.valueChanged(field.name);
          clearTimeout(timer);
          if (!revealed && (byForm || latest.current.validateOn !== 'change')) update();
          else if (field.validation?.debounce) timer = setTimeout(() => void run(), field.validation.debounce);
          else void run();
        };
        field.blur = () => {
          if (!marked && (revealed || latest.current.validateOn !== 'submit')) afterPress(() => void run());
        };
        const entry: FieldEntry = {
          name: () => field.name ?? '',
          element: () => field.element?.() ?? null,
          value: () => field.value,
          validate: run,
          conceal: (edited) => {
            clearTimeout(timer);
            token++;
            revealed = false;
            validating = false;
            marked = false;
            ownPassed = false;
            warned = NO_ERRORS;
            resetting = true;
            if (edited) dismiss();
            onUserAction(() => (resetting = false));
            update();
          },
          dependencies: () => field.validation?.dependencies,
          revalidate: () => {
            if (revealed) void run();
          },
          status: () => shown ?? NO_VIEW,
          mark: (errors, warnings) => {
            token++;
            revealed = true;
            validating = false;
            marked = true;
            ownPassed = false;
            if (errors) rules = errors;
            if (warnings) warned = warnings;
            update();
          },
          schemaChanged: (issue) => {
            if (!ownPassed) return;
            rules = issue ? [issue] : NO_ERRORS;
            update();
          },
        };
        const unregister = register(entry);
        attached.current.add(update);
        update();
        return () => {
          clearTimeout(timer);
          unregister();
          attached.current.delete(update);
        };
      },
    };
    return { context: value, runSchema };
    // `latest`, `node`, `submitRun` and `schemaSeq` are refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [validationBehavior, validateOn, validationErrors, messages, locale, store, size, disabled]);
  // New server errors show on the attached fields.
  useEffect(() => attached.current.forEach((update) => update()), [validationErrors]);

  const ordered = (): FieldEntry[] =>
    [...entries.current].sort((a, b) => {
      const x = a.element();
      const y = b.element();
      if (!x || !y) return x ? -1 : y ? 1 : 0;
      return x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });

  /** Runs the rules of `list` with one schema run. */
  const runRules = (list: readonly FieldEntry[], quiet: boolean): { readonly results: (readonly string[] | Promise<readonly string[]>)[]; readonly run: SchemaRun | Promise<SchemaRun> | null } => {
    const run = runSchema();
    submitRun.current = run;
    try {
      return { results: list.map((e) => e.validate(quiet)), run };
    } finally {
      submitRun.current = null;
    }
  };

  /** Errors by field name (`#index` without one). */
  const errorsOf = (list: readonly FieldEntry[], results: readonly (readonly string[])[], other: SchemaRun['other'] | undefined): Record<string, readonly string[]> => {
    const errors: Record<string, readonly string[]> = {};
    results.forEach((r, i) => {
      if (r.length) errors[list[i]!.name() || `#${i}`] = r;
    });
    return { ...errors, ...other };
  };

  // The store reaches the mounted form through its host.
  const hostRef = useRef({ ordered: (): FieldEntry[] => [], runRules, errorsOf });
  useLayoutEffect(() => {
    hostRef.current = { ordered, runRules, errorsOf };
  });
  useLayoutEffect(() => {
    if (!store) return;
    const host = {
      element: () => node.current,
      entries: entries.current,
      validate: async (match: (name: string) => boolean, quiet: boolean) => {
        const h = hostRef.current;
        const list = h.ordered().filter((entry) => match(entry.name()));
        if (!quiet) for (const entry of list) entry.commit?.();
        const { results, run } = h.runRules(list, quiet);
        const [settled, schemaRun] = await Promise.all([Promise.all(results), run]);
        const other = Object.fromEntries(Object.entries(schemaRun?.other ?? {}).filter(([key]) => match(key)));
        return errorFields(h.errorsOf(list, settled, other));
      },
      preserve: () => latest.current.preserve !== false,
      valuesChanged: (changed: object) => latest.current.onValuesChange?.(changed as never, store.fieldsValue() as Values),
      fieldsChanged: (names: readonly string[]) => {
        const l = latest.current;
        const changed = names.map((name) => store.field(name));
        if (l.onFieldsChange) l.onFieldsChange(changed, store.names().map((name) => store.field(name)));
        if (l.name) providerRef.current?.changed(l.name, changed);
      },
    };
    store.host = host;
    return () => {
      if (store.host === host) store.host = null;
    };
  }, [store]);
  const providerRef = useRef(provider);
  useLayoutEffect(() => {
    providerRef.current = provider;
  });
  useLayoutEffect(() => (store && name ? provider?.register(name, store.instance) : undefined), [store, name, provider]);
  useEffect(() => store?.setInitials(initialValues as object | undefined), [store, initialValues]);

  /** A submit passed (or skipped) validation. */
  const passed = (): void => {
    if (!store) return;
    const values = store.fieldsValue() as Values;
    onFinish?.(values);
    if (name) provider?.finished(name, values);
  };

  const finish = (form: HTMLFormElement, list: FieldEntry[], results: (readonly string[])[], other: SchemaRun['other'] | undefined): boolean => {
    const errors = errorsOf(list, results, other);
    let first: HTMLElement | null = null;
    results.forEach((r, i) => {
      if (r.length) first ??= list[i]!.element();
    });
    // Native controls outside Salmon fields.
    let valid = Object.keys(errors).length === 0;
    if (valid && !form.checkValidity()) {
      valid = false;
      for (const el of Array.from(form.elements)) {
        const c = el as HTMLInputElement;
        if (c.willValidate && !c.validity.valid) {
          first ??= c;
          if (c.name) errors[c.name] = [c.validationMessage];
        }
      }
    }
    latest.current.onValidate?.({ valid, errors });
    if (!valid && store) onFinishFailed?.({ values: store.fieldsValue() as Values, errorFields: errorFields(errors) });
    const scroll = latest.current.scrollToFirstError;
    if (!valid && latest.current.validationBehavior !== 'aria' && scroll !== false) {
      if (scroll) revealElement(first as HTMLElement | null, scroll === true ? undefined : scroll, true);
      else (first as HTMLElement | null)?.focus();
    }
    return valid;
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void => {
    const form = event.currentTarget;
    const submitter = event.nativeEvent.submitter;
    if (onFinish && action === undefined) event.preventDefault();
    if (replay.current) {
      const { valid } = replay.current;
      replay.current = null;
      onSubmit?.(event);
      if (valid) passed();
      return;
    }
    let skip = false;
    const before: FormValidateEvent = {
      form,
      get defaultPrevented() {
        return skip;
      },
      preventDefault() {
        skip = true;
      },
    };
    const list = ordered();
    for (const entry of list) entry.commit?.();
    latest.current.onBeforeValidate?.(before);
    if (!skip) {
      const { results, run } = runRules(list, false);
      const blocking = latest.current.validationBehavior !== 'aria';
      if (results.some(isPromise) || (run && isPromise(run))) {
        // wait for pending rules, then submit again or focus the first error.
        event.preventDefault();
        void Promise.all([Promise.all(results), run]).then(([settled, schemaRun]) => {
          const valid = finish(form, list, settled, schemaRun?.other);
          if (valid || !blocking) {
            replay.current = { valid };
            // The same button again: its name, value and formAction belong to the submission.
            form.requestSubmit(submitter && (submitter as HTMLButtonElement).form === form ? submitter : null);
          }
        });
        return;
      }
      const valid = finish(form, list, results as (readonly string[])[], (run as SchemaRun | null)?.other);
      if (!valid) {
        if (blocking) event.preventDefault();
        else onSubmit?.(event);
        return;
      }
    }
    onSubmit?.(event);
    passed();
  };

  const handleReset = (event: FormEvent<HTMLFormElement>): void => {
    onReset?.(event);
    if (event.target !== event.currentTarget) return;
    for (const entry of entries.current) entry.conceal();
    store?.resetValues();
  };

  return (
    <FormContext value={context}>
      <form
        {...rest}
        action={action as never}
        // Salmon shows the messages; the browser's bubbles stay off (still works through reportValidity()).
        noValidate={noValidate ?? true}
        className={cx(layout && 'salmon-form', className) || undefined}
        style={{ ...(typeof requiredMark === 'object' ? { '--salmon-form-optional': JSON.stringify(requiredMark.optional) } : null), ...(labelWidth === undefined ? null : { '--salmon-form-label-width': typeof labelWidth === 'number' ? `${labelWidth}px` : labelWidth }), ...style } as CSSProperties}
        data-required-mark={typeof requiredMark === 'object' ? 'optional' : requiredMark}
        data-layout={layout}
        data-label-align={layout && labelAlign}
        data-label-width={layout && labelWidth !== undefined ? '' : undefined}
        data-colon={layout && colon ? '' : undefined}
        ref={setRef}
        onSubmit={handleSubmit}
        onReset={handleReset}
      >
        {children}
      </form>
    </FormContext>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace
export declare namespace Form {
  export const Section: typeof FormSection;
}
Object.assign(Form, { Section: FormSection });
