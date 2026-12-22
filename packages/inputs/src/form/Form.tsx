'use client';

import { use, useEffect, useLayoutEffect, useMemo, useRef, type FormEvent, type SubmitEvent, type FormHTMLAttributes, type ReactNode, type Ref } from 'react';
import { afterPress, FormContext, type FieldEntry, type FormContextValue, type ValidateOn, type ValidationBehavior, type ValidationErrors } from '@salmonui/core/internal/field/context';
import { assignRef } from '@salmonui/core/internal/form';
import { LocaleContext, useLocaleText } from '@salmonui/core/internal/locale';
import { compileValidationRules, firstMessage, NO_ERRORS, type FieldValidation, type StandardSchemaV1 } from '@salmonui/core/validation';
import { messagesOf, onUserAction } from '../internal/field/field.js';
import { FormSection } from './FormSection.js';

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

export interface FormProps extends Omit<FormHTMLAttributes<HTMLFormElement>, 'action'> {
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
   * `requiredMark={false}`.
   */
  readonly requiredMark?: boolean | undefined;
  /**
   * A Standard Schema (Zod, Valibot, ArkType, ...) of the whole form: it
   * checks `{ [name]: value }` of the named fields (multi-value fields as
   * arrays) when a field validates and on submit. An issue shows on the field
   * named by its first `path` segment; issues without a path or for other
   * names show nowhere but still block the submit (`onValidate` lists them
   * under their key, `''` without a path). May be async.
   */
  readonly schema?: StandardSchemaV1 | undefined;
}

const isPromise = <T,>(x: T | Promise<T>): x is Promise<T> => typeof (x as Promise<unknown> | null)?.then === 'function';

/** The `Form` `schema` issues: the first message per field name, and the other ones (keyed by path key, `''` without a path). */
interface SchemaRun {
  readonly byName: ReadonlyMap<string, string>;
  readonly other: Readonly<Record<string, readonly string[]>>;
}

/**
 * A native `<form>` that validates its Salmon fields on submit. Native submission, `FormData`, `useFormStatus` and React 19
 * actions work unchanged. `ref` is the `<form>`.
 */
export function Form(props: FormProps): ReactNode {
  const { children, ref, validationBehavior = 'native', validateOn, validationErrors, onBeforeValidate, onValidate, onSubmit, onReset, noValidate, action, requiredMark, schema: _schema, ...rest } = props;
  const entries = useRef(new Set<FieldEntry>());
  const node = useRef<HTMLFormElement | null>(null);
  // Set while a submit replays after async rules settled.
  const replay = useRef(false);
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
    const register = (entry: FieldEntry): (() => void) => {
      entries.current.add(entry);
      return () => void entries.current.delete(entry);
    };
    /** Runs the form `schema` on the named fields' values; null without a schema. */
    const runSchema = (): SchemaRun | Promise<SchemaRun> | null => {
      const schema = latest.current.schema;
      if (!schema) return null;
      const values: Record<string, unknown> = {};
      for (const entry of entries.current) {
        const name = entry.name();
        if (name) values[name] = entry.value();
      }
      const failed: SchemaRun = { byName: new Map(), other: { '': [messages.validate] } };
      const map = (result: StandardSchemaV1.Result<unknown>): SchemaRun => {
        const byName = new Map<string, string>();
        const other: Record<string, string[]> = {};
        for (const issue of result.issues ?? []) {
          const head = issue.path?.[0];
          const key = head === undefined ? '' : String(typeof head === 'object' && head !== null ? head.key : head);
          const message = issue.message || messages.validate;
          if (key && Object.prototype.hasOwnProperty.call(values, key)) {
            if (!byName.has(key)) byName.set(key, message);
          } else (other[key] ??= []).push(message);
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
    /** Built-in rules, the field schema, custom rules, then the form schema, with the form's messages (as the inputs field primitive runs them). */
    const check = (rules: FieldValidation | undefined, value: unknown, name: string, ownPassed: () => void): readonly string[] | Promise<readonly string[]> => {
      const v = Array.isArray(value) && !value.length ? null : value;
      const compiled = rules ? compileValidationRules(rules, messages, false, locale) : null;
      const errors = compiled ? compiled.validate(v, null) : NO_ERRORS;
      // A failing own rule keeps its error; the form schema still runs for the other fields.
      if (errors.length) {
        void schemaIssue(name);
        return errors;
      }
      let reached = false;
      const schema = compiled?.schema;
      const custom = compiled?.custom;
      const out = firstMessage([
        schema && (() => schema(v)),
        custom && v != null && v !== '' && (() => {
          const ctx = { name, formData: node.current ? new FormData(node.current) : null, isNew: false as const };
          return custom(v, ctx, ctx) as string | null | PromiseLike<string | null>;
        }),
        () => {
          reached = true;
          ownPassed();
          return schemaIssue(name);
        },
      ]);
      const done = (message: string | null): readonly string[] => {
        if (message && !reached) void schemaIssue(name);
        return message ? [message] : NO_ERRORS;
      };
      return isPromise(out) ? out.then(done, () => [messages.validate]) : done(out);
    };
    const value: FormContextValue = {
      validationBehavior,
      validateOn,
      validationErrors,
      register,
      schemaIssue,
      attach: (field) => {
        let revealed = false;
        let resetting = false;
        let token = 0;
        let rules = NO_ERRORS;
        let dismissed: object | undefined;
        // The field's own rules passed in its last settled run, so its error is the form schema's.
        let ownPassed = false;
        const update = (): void => {
          const all = latest.current.validationErrors;
          const server = field.name && all && dismissed !== all ? all[field.name] : undefined;
          field.show(field.disabled ? NO_ERRORS : revealed && rules.length ? rules : server ? [server].flat() : NO_ERRORS);
        };
        const run = (): readonly string[] | Promise<readonly string[]> => {
          const id = ++token;
          let reached = false;
          ownPassed = false;
          const settle = (errors: readonly string[]): readonly string[] => {
            if (id === token) {
              revealed = true;
              rules = errors;
              ownPassed = reached;
              update();
            }
            return errors;
          };
          const out = !field.disabled ? check(field.validation, field.value, field.name ?? '', () => void (reached = true)) : NO_ERRORS;
          return isPromise(out) ? out.then(settle) : settle(out);
        };
        field.changed = () => {
          // A value restored by a form reset (React 19 resets a form after its action) keeps server errors.
          if (!resetting) dismissed = latest.current.validationErrors;
          resetting = false;
          if (revealed || latest.current.validateOn === 'change') void run();
          else update();
        };
        field.blur = () => {
          if (revealed || latest.current.validateOn !== 'submit') afterPress(() => void run());
        };
        const unregister = register({
          name: () => field.name ?? '',
          element: () => field.element?.() ?? null,
          value: () => field.value,
          validate: run,
          conceal: () => {
            token++;
            revealed = false;
            ownPassed = false;
            resetting = true;
            onUserAction(() => (resetting = false));
            update();
          },
          schemaChanged: (issue) => {
            if (!ownPassed) return;
            rules = issue ? [issue] : NO_ERRORS;
            update();
          },
        });
        attached.current.add(update);
        update();
        return () => {
          unregister();
          attached.current.delete(update);
        };
      },
    };
    return { context: value, runSchema };
    // `latest`, `node`, `submitRun` and `schemaSeq` are refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [validationBehavior, validateOn, validationErrors, messages, locale]);
  // New server errors show on the attached fields.
  useEffect(() => attached.current.forEach((update) => update()), [validationErrors]);

  const ordered = (): FieldEntry[] =>
    [...entries.current].sort((a, b) => {
      const x = a.element();
      const y = b.element();
      if (!x || !y) return 0;
      return x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });

  const finish = (form: HTMLFormElement, list: FieldEntry[], results: (readonly string[])[], other: SchemaRun['other'] | undefined): boolean => {
    const errors: Record<string, readonly string[]> = { ...other };
    let first: HTMLElement | null = null;
    results.forEach((r, i) => {
      if (r.length === 0) return;
      const entry = list[i] as FieldEntry;
      errors[entry.name() || `#${i}`] = r;
      first ??= entry.element();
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
    if (!valid && latest.current.validationBehavior !== 'aria') (first as HTMLElement | null)?.focus();
    return valid;
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void => {
    const form = event.currentTarget;
    const submitter = event.nativeEvent.submitter;
    if (replay.current) {
      replay.current = false;
      onSubmit?.(event);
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
      // One schema run for every field of this submit.
      const run = runSchema();
      submitRun.current = run;
      let results: (readonly string[] | Promise<readonly string[]>)[];
      try {
        results = list.map((e) => e.validate());
      } finally {
        submitRun.current = null;
      }
      const blocking = latest.current.validationBehavior !== 'aria';
      if (results.some(isPromise) || (run && isPromise(run))) {
        // wait for pending rules, then submit again or focus the first error.
        event.preventDefault();
        void Promise.all([Promise.all(results), run]).then(([settled, schemaRun]) => {
          const valid = finish(form, list, settled, schemaRun?.other);
          if (valid || !blocking) {
            replay.current = true;
            // The same button again: its name, value and formAction belong to the submission.
            form.requestSubmit(submitter && (submitter as HTMLButtonElement).form === form ? submitter : null);
          }
        });
        return;
      }
      const valid = finish(form, list, results as (readonly string[])[], (run as SchemaRun | null)?.other);
      if (!valid && blocking) {
        event.preventDefault();
        return;
      }
    }
    onSubmit?.(event);
  };

  const handleReset = (event: FormEvent<HTMLFormElement>): void => {
    onReset?.(event);
    for (const entry of entries.current) entry.conceal();
  };

  return (
    <FormContext value={context}>
      <form
        {...rest}
        action={action as never}
        // Salmon shows the messages; the browser's bubbles stay off (still works through reportValidity()).
        noValidate={noValidate ?? true}
        data-required-mark={requiredMark}
        ref={(el) => {
          node.current = el;
          assignRef(ref as never, el);
        }}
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
