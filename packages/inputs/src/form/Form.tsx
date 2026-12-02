'use client';

import { use, useEffect, useLayoutEffect, useMemo, useRef, type FormEvent, type SubmitEvent, type FormHTMLAttributes, type ReactNode, type Ref } from 'react';
import { afterPress, FormContext, type FieldEntry, type FormContextValue, type ValidateOn, type ValidationBehavior, type ValidationErrors } from '@salmonui/core/internal/field/context';
import { assignRef } from '@salmonui/core/internal/form';
import { LocaleContext, useLocaleText } from '@salmonui/core/internal/locale';
import { compileValidationRules, NO_ERRORS, type FieldValidation } from '@salmonui/core/validation';
import { messagesOf } from '../internal/field/field.js';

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
}

const isPromise = (x: unknown): x is Promise<readonly string[]> => typeof (x as Promise<unknown> | null)?.then === 'function';

/**
 * A native `<form>` that validates its Salmon fields on submit. Native submission, `FormData`, `useFormStatus` and React 19
 * actions work unchanged. `ref` is the `<form>`.
 */
export function Form(props: FormProps): ReactNode {
  const { children, ref, validationBehavior = 'native', validateOn, validationErrors, onBeforeValidate, onValidate, onSubmit, onReset, noValidate, action, requiredMark, ...rest } = props;
  const entries = useRef(new Set<FieldEntry>());
  const node = useRef<HTMLFormElement | null>(null);
  // Set while a submit replays after async rules settled.
  const replay = useRef(false);
  const latest = useRef(props);
  useLayoutEffect(() => {
    latest.current = props;
  });
  // Fields validated through `attach` (Select, Combobox, the pickers): their display updates.
  const attached = useRef(new Set<() => void>());
  const text = useLocaleText('validation', undefined);
  const messages = useMemo(() => messagesOf(text), [text]);
  const locale = use(LocaleContext)?.locale;
  const context = useMemo<FormContextValue>(() => {
    const register = (entry: FieldEntry): (() => void) => {
      entries.current.add(entry);
      return () => void entries.current.delete(entry);
    };
    /** Built-in rules, then custom ones, with the form's messages (as the inputs field primitive runs them). */
    const check = (rules: FieldValidation, value: unknown, name: string): readonly string[] | Promise<readonly string[]> => {
      const v = Array.isArray(value) && !value.length ? null : value;
      const compiled = compileValidationRules(rules, messages, false, locale);
      const errors = compiled.validate(v, null);
      if (errors.length || !compiled.custom || v == null || v === '') return errors;
      const ctx = { name, formData: node.current ? new FormData(node.current) : null, isNew: false as const };
      const out = compiled.custom(v, ctx, ctx);
      const done = (message: string | null): readonly string[] => (message ? [message] : NO_ERRORS);
      return isPromise(out) ? Promise.resolve(out).then(done as never, () => [messages.validate]) : done(out as string | null);
    };
    return {
      validationBehavior,
      validateOn,
      validationErrors,
      register,
      attach: (field) => {
        let revealed = false;
        let resetting = false;
        let token = 0;
        let rules = NO_ERRORS;
        let dismissed: object | undefined;
        const update = (): void => {
          const all = latest.current.validationErrors;
          const server = field.name && all && dismissed !== all ? all[field.name] : undefined;
          field.show(field.disabled ? NO_ERRORS : revealed && rules.length ? rules : server ? [server].flat() : NO_ERRORS);
        };
        const run = (): readonly string[] | Promise<readonly string[]> => {
          const id = ++token;
          const settle = (errors: readonly string[]): readonly string[] => {
            if (id === token) {
              revealed = true;
              rules = errors;
              update();
            }
            return errors;
          };
          const out = field.validation && !field.disabled ? check(field.validation, field.value, field.name ?? '') : NO_ERRORS;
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
          validate: run,
          conceal: () => {
            token++;
            revealed = false;
            resetting = true;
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
    // `latest` and `node` are refs.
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

  const finish = (form: HTMLFormElement, list: FieldEntry[], results: (readonly string[])[]): boolean => {
    const errors: Record<string, readonly string[]> = {};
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
    latest.current.onBeforeValidate?.(before);
    if (!skip) {
      const list = ordered();
      const results = list.map((e) => e.validate());
      const blocking = latest.current.validationBehavior !== 'aria';
      if (results.some(isPromise)) {
        // wait for pending rules, then submit again or focus the first error.
        event.preventDefault();
        void Promise.all(results).then((settled) => {
          const valid = finish(form, list, settled);
          if (valid || !blocking) {
            replay.current = true;
            form.requestSubmit();
          }
        });
        return;
      }
      const valid = finish(form, list, results as (readonly string[])[]);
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
