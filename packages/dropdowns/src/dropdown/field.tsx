'use client';

// Field parts of Select and Combobox (`DropdownFieldProps`): the public `Select` / `Combobox` render the bare
// control through `FieldParts`, so packages that import the bare control
// (`@salmonui/dropdowns/internal/select`, `.../internal/combobox`) and label it
// themselves carry none of this code.

import { use, useId, useState, type ComponentType, type FocusEvent, type MouseEvent, type ReactNode } from 'react';
import { useConfigDefaults } from '@salmonui/core/internal/config';
import { FieldStateContext } from '@salmonui/core/internal/field/context';
import { requiredBy, useFormField } from '@salmonui/core/internal/field/form-field';
import type { DropdownFieldProps } from './types.js';

/** ARIA the control receives; explicit `aria-*` props spread after it win. */
export interface FieldAria {
  readonly 'aria-labelledby'?: string | undefined;
  readonly 'aria-describedby'?: string | undefined;
  readonly 'aria-invalid'?: true | undefined;
}

// Pressing the label focuses the control, as a native <label for> does; the popup listbox lives in a portal.
const focusControl = (event: MouseEvent<HTMLElement>): void => event.currentTarget.parentElement?.querySelector<HTMLElement>('[role="combobox"]')?.focus();

/** The control props `FieldParts` reads for `validation` and `name` inside a `Form`. */
interface ControlProps {
  readonly id?: string | undefined;
  readonly name?: string | undefined;
  readonly value?: unknown;
  readonly defaultValue?: unknown;
  readonly onValueChange?: ((value: unknown, event: unknown) => void) | undefined;
  readonly required?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly onBlur?: ((event: FocusEvent<HTMLElement>) => void) | undefined;
  readonly fullWidth?: boolean | undefined;
}

/**
 * Renders `control` (the field ARIA, then every other prop) inside
 * `.salmon-dropdown-field` with the label, description and error parts, or
 * alone when none of them is set. Inside a `Form`, `validation` runs there
 * like a TextField's and server errors (`validationErrors`) for `name` show
 * with or without it: the control gets an id, its value is tracked and its
 * blur reported.
 */
export function FieldParts<P extends object>(props: DropdownFieldProps & P & { readonly control: ComponentType<P> }): ReactNode {
  const { label, description, errorMessage, invalid, validation, control: Control, ...rest } = useConfigDefaults(props);
  const own = rest as ControlProps;
  const base = useId();
  const id = own.id ?? `${base}c`;
  const [inner, setInner] = useState(own.defaultValue);
  // A named field takes part even without rules, so its server errors show and clear on change as a TextField's
  // do; inside a `Field` (its `inputProps` carry the `name`) the Field shows them instead.
  const inField = use(FieldStateContext) != null;
  const tracked = validation != null || (own.name != null && !inField);
  const [errors, blur] = useFormField({ name: tracked ? own.name : undefined, value: own.value !== undefined ? own.value : inner, validation, disabled: own.disabled, element: () => document.getElementById(id) });
  const bad = invalid || errors.length > 0;
  const message = bad ? (errorMessage ?? errors[0]) : null;
  const error = message != null;
  const control = (
    <Control
      aria-labelledby={label != null ? `${base}l` : undefined}
      aria-describedby={[description != null && `${base}d`, error && `${base}e`].filter(Boolean).join(' ') || undefined}
      aria-invalid={bad || undefined}
      {...(rest as unknown as P)}
      {...(tracked
        ? {
            id,
            required: own.required || requiredBy(validation),
            onValueChange: (value: unknown, event: unknown) => {
              setInner(value);
              own.onValueChange?.(value, event);
            },
            // Focus moving into the popup (a search field) stays inside the field.
            onBlur: (event: FocusEvent<HTMLElement>) => {
              own.onBlur?.(event);
              if (!(event.relatedTarget as Element | null)?.closest('.salmon-dropdown-popup')) blur();
            },
          }
        : null)}
    />
  );
  if (label == null && description == null && !error) return control;
  return (
    <div className="salmon-dropdown-field" data-full-width={own.fullWidth ? '' : undefined}>
      {label != null && (
        <label className="salmon-dropdown-field-label" id={`${base}l`} onClick={focusControl}>
          {label}
        </label>
      )}
      {control}
      {description != null && (
        <div className="salmon-dropdown-field-description" id={`${base}d`}>
          {description}
        </div>
      )}
      {error && (
        <div className="salmon-dropdown-field-error" id={`${base}e`}>
          {message}
        </div>
      )}
    </div>
  );
}
