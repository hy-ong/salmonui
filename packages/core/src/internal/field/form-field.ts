'use client';

// `validation` for the fields outside `@salmonui/inputs` (Select, Combobox,
// the calendar pickers): the enclosing `Form` runs the rules and decides
// when errors show, as it does for the inputs field primitive (after the
// first blur by `validateOn`, a change or a submit; server errors until the
// value changes). Outside a `Form` there are no errors.

import { use, useEffect, useLayoutEffect, useState } from 'react';
import type { FieldValidation } from '../../validation.js';
import { FormContext, type FormField, type FormFieldView } from './context.js';
import type { FieldExtras } from './form-control.js';

const NONE: readonly string[] = Object.freeze([]);
/** Nothing to show. */
export const NO_VIEW: FormFieldView = Object.freeze({ errors: NONE, warnings: NONE, validating: false, valid: false });

export interface FormFieldProps {
  readonly name?: string | undefined;
  /** The value the rules check (an empty array counts as empty). */
  readonly value: unknown;
  readonly validation?: FieldValidation | undefined;
  readonly disabled?: boolean | undefined;
  /** The element focused when the field is the first invalid one. */
  readonly element: () => HTMLElement | null;
}

/** The errors to show, the blur handler and the whole view of a field validated by its `Form`. */
export function useFormField(props: FormFieldProps): readonly [errors: readonly string[], blur: () => void, view: FormFieldView] {
  const form = use(FormContext);
  const [view, show] = useState(NO_VIEW);
  const [field] = useState<FormField>(() => ({ show }));
  useLayoutEffect(() => {
    const changed = 'value' in field && field.value !== props.value;
    Object.assign(field, props);
    if (changed) field.changed?.();
  });
  useEffect(() => form?.attach(field), [form, field]);
  return [view.errors, () => field.blur?.(), view];
}

/** Whether `validation` has a `required` rule, so the field marks itself required. */
export function requiredBy(validation: FieldValidation | undefined): boolean {
  const rule = validation?.required;
  return Array.isArray(rule) ? Boolean(rule[0]) : Boolean(rule);
}

/** `data-*` state hooks of a field root for the messages and icons of `Form`. */
export function viewAttrs(view: FormFieldView, extras: FieldExtras): { readonly 'data-warning': '' | undefined; readonly 'data-valid': '' | undefined; readonly 'data-validating': '' | undefined; readonly 'data-feedback': '' | undefined } {
  return {
    'data-warning': view.warnings.length ? '' : undefined,
    'data-valid': view.valid ? '' : undefined,
    'data-validating': view.validating ? '' : undefined,
    'data-feedback': extras.hasFeedback ? '' : undefined,
  };
}
