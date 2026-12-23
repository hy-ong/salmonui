// Form context of the field primitive. `Form`
// provides it; every field registers one entry so a submit can validate,
// reveal and focus fields without re-rendering the others.
import { createContext, use, type ReactNode } from 'react';
import type { FieldValidation } from '../../validation.js';

/** When errors become visible. */
export type ValidateOn = 'blur' | 'change' | 'submit';

/** `'native'` blocks an invalid submit; `'aria'` marks fields and lets it proceed. */
export type ValidationBehavior = 'native' | 'aria';

/** Server errors keyed by field `name`. */
export type ValidationErrors = Readonly<Record<string, string | readonly string[] | undefined>>;

/** What a field shows. */
export interface FieldStatus {
  readonly errors: readonly string[];
  readonly warnings: readonly string[];
  readonly validating: boolean;
}

/** One registered field. */
export interface FieldEntry {
  readonly name: () => string;
  /** The element focused when the field is the first invalid one. */
  readonly element: () => HTMLElement | null;
  /** The current value (the `Form` `schema` checks the object of every named field's value). */
  readonly value: () => unknown;
  /** Applies the field's normalization (TextField `trim`) before a submit validates. */
  readonly commit?: (() => void) | undefined;
  /** Runs every rule now: the errors, or a promise while async rules are pending. `quiet` only reports: the field shows nothing. */
  readonly validate: (quiet?: boolean) => readonly string[] | Promise<readonly string[]>;
  /** Hides errors again (form reset); with `edited`, server errors too (a value set through the form instance). */
  readonly conceal: (edited?: boolean) => void;
  /** Names of the fields whose changes check this one again. */
  readonly dependencies: () => readonly string[] | undefined;
  /** Runs the rules again if the field was already checked. */
  readonly revalidate: () => void;
  readonly status: () => FieldStatus;
  /** Shows messages from outside the rules (`setFields`) until the value changes or a submit validates. */
  readonly mark: (errors: readonly string[] | undefined, warnings: readonly string[] | undefined) => void;
  /**
   * Takes this field's `Form` `schema` issue (null when none) from a run
   * another field started, so a cross-field issue appears or clears at once.
   * Applies only while the field's own rules passed in its last validation;
   * its own rules do not run again.
   */
  readonly schemaChanged?: ((issue: string | null) => void) | undefined;
}

/** The size of every field in a form that sets it (the fields' own size union). */
export type FormFieldSize = 'sm' | 'md' | 'lg';

/** What a field that takes its value from the form registers with the form's values. */
export interface FieldBinding {
  /** The user changed the value. */
  touched: boolean;
  /** The field's own `defaultValue`: its initial value unless the form has one. */
  initial: unknown;
  /** The value an untouched field without an initial value reports (`''`, `false`, `null`). */
  empty: unknown;
  /** Proposes a value to the parent of a field whose `value` prop is set. */
  propose: ((value: unknown) => void) | undefined;
  /** The field's own `preserve`; default the form's. */
  preserve?: boolean | undefined;
}

/** The values of a `Form` that holds them (`form`, `initialValues`, `onFinish`, ...). Names are paths: `user.address.city`. */
export interface FormValueStore {
  readonly subscribe: (listener: () => void) => () => void;
  readonly get: (name: string) => unknown;
  readonly has: (name: string) => boolean;
  /** Every value, also of fields that are not mounted. */
  readonly all: () => object;
  readonly bind: (name: string, binding: FieldBinding) => () => void;
  /** The user changed the field. */
  readonly change: (name: string, value: unknown) => void;
  /** Takes over the value of a field whose `value` prop is set. */
  readonly mirror: (name: string, value: unknown) => void;
  /** The name the field `name` had when the current `validationErrors` arrived (the rows of a `FormList` move); null in a row added since. */
  readonly arrivedAs: (name: string) => string | null;
}

export interface FormContextValue {
  /** Set when the form holds the values of its fields; otherwise each field holds its own. */
  readonly values: FormValueStore | undefined;
  readonly size: FormFieldSize | undefined;
  readonly disabled: boolean | undefined;
  /** A field's value changed: fields that depend on it check their rules again. */
  readonly valueChanged: (name: string) => void;
  /** The errors, warnings or validating state a field shows changed. */
  readonly statusChanged: (entry: FieldEntry) => void;
  readonly validationBehavior: ValidationBehavior;
  readonly validateOn: ValidateOn | undefined;
  readonly validationErrors: ValidationErrors | undefined;
  readonly register: (entry: FieldEntry) => () => void;
  /**
   * The first issue of the `Form`'s `schema` for the field `name`, run on the
   * values of every registered field; null when valid or without a schema.
   */
  readonly schemaIssue: (name: string) => string | null | Promise<string | null>;
  /** Validates `field` with the form (`useFormField`); returns the detach function. */
  readonly attach: (field: FormField) => () => void;
}

/** What a field validated by its `Form` displays; `valid` once checked without a message. */
export interface FormFieldView extends FieldStatus {
  readonly valid: boolean;
}

/**
 * A field whose rules the `Form` runs for its component (Select, Combobox,
 * the calendar pickers; `useFormField`). The component keeps the props
 * current and calls `changed` after a value change; `Form` sets
 * `changed` and `blur` and calls `show` with the errors to display.
 */
export interface FormField {
  name?: string | undefined;
  value?: unknown;
  validation?: FieldValidation | undefined;
  disabled?: boolean | undefined;
  /** The element focused when the field is the first invalid one. */
  element?: (() => HTMLElement | null) | undefined;
  readonly show: (view: FormFieldView) => void;
  changed?: () => void;
  blur?: () => void;
}

export const FormContext = createContext<FormContextValue | null>(null);

/**
 * Runs `reveal` now, or at the `mouseup` of a press in progress: an error
 * shown while the pointer is down moves what is under it, and the click
 * that moved focus out of the field would land on another element. The
 * click target is fixed by then, so revealing at `mouseup` is safe.
 */
export function afterPress(reveal: () => void): void {
  if (document.querySelector(':active')) document.addEventListener('mouseup', reveal, { once: true });
  else reveal();
}

// The field state of the nearest field: shared here so a field outside the
// Inputs package (the rich text editor) reads the `Field` it sits in.

export interface FieldState {
  readonly inputId: string;
  readonly labelId: string;
  readonly descriptionId: string;
  readonly errorId: string;
  /** Errors currently shown (rules, native constraints, server). */
  readonly errors: readonly string[];
  /** True while an error is shown or `invalid` is set. */
  readonly invalid: boolean;
  readonly validating: boolean;
  /** Messages of the `validation.warn` rules; they do not make the field invalid. */
  readonly warnings: readonly string[];
  readonly warningId: string;
  readonly hasDescription: boolean;
  /** Content of the hint button after the label. */
  readonly tooltip: ReactNode;
  /** ARIA wiring for the element that owns the value. */
  readonly inputProps: {
    readonly id: string;
    readonly 'aria-describedby': string | undefined;
    readonly 'aria-invalid': true | undefined;
    readonly 'aria-errormessage': string | undefined;
    /** True when the rules have `required`, so `requiredMark` marks the label as it does for `required`. */
    readonly 'aria-required': true | undefined;
  };
  /** `data-*` state hooks for the root. */
  readonly rootProps: {
    readonly 'data-invalid': '' | undefined;
    readonly 'data-disabled': '' | undefined;
    readonly 'data-validating': '' | undefined;
    readonly 'data-warning': '' | undefined;
    readonly 'data-valid': '' | undefined;
    readonly 'data-feedback': '' | undefined;
  };
  /** Call from the control's blur handler. */
  readonly onBlur: () => void;
  /** Runs every rule now and reveals the result (e.g. on commit). */
  readonly validate: () => readonly string[] | Promise<readonly string[]>;
  readonly errorMessage: ReactNode | ((ctx: { readonly errors: readonly string[] }) => ReactNode) | undefined;
}

/** The field state of the nearest field (`useFieldContext`, `FieldError`, `FieldDescription`). */
export const FieldStateContext = createContext<FieldState | null>(null);

/** The state of the enclosing `Field`, or null outside one. */
export function useFieldContext(): FieldState | null {
  return use(FieldStateContext);
}
