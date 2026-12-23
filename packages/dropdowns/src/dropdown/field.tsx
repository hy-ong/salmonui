'use client';

// Field parts of the dropdowns and Listbox (`DropdownFieldProps`): the public components render the bare
// control through `FieldParts`, so packages that import the bare control
// (`@salmonui/dropdowns/internal/select`, `.../internal/combobox`) and label it
// themselves carry none of this code.

import { use, useId, useState, type ComponentType, type FocusEvent, type MouseEvent, type ReactNode } from 'react';
import { FieldStateContext } from '@salmonui/core/internal/field/context';
import { CHOICE_CONTROL, fieldExtrasOf, useFormControl, type ControlSpec } from '@salmonui/core/internal/field/form-control';
import { requiredBy, useFormField, viewAttrs } from '@salmonui/core/internal/field/form-field';
import { LabelTooltip } from '@salmonui/core/internal/field/label-tooltip';
import type { DropdownFieldProps } from './types.js';

/** ARIA the control receives; explicit `aria-*` props spread after it win. */
export interface FieldAria {
  readonly 'aria-labelledby'?: string | undefined;
  readonly 'aria-describedby'?: string | undefined;
  readonly 'aria-invalid'?: true | undefined;
}

// Pressing the label focuses the control, as a native <label for> does; the popup listbox lives in a portal.
const focusControl = (event: MouseEvent<HTMLElement>): void => event.currentTarget.closest('.salmon-dropdown-field')?.querySelector<HTMLElement>('[role="combobox"], .salmon-listbox-list')?.focus();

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
  readonly size?: string | undefined;
}

/**
 * Renders `control` (the field ARIA, then every other prop) inside
 * `.salmon-dropdown-field` with the label, description and error parts, or
 * alone when none of them is set. Inside a `Form`, `validation` runs there
 * like a TextField's and server errors (`validationErrors`) for `name` show
 * with or without it: the control gets an id, its value is tracked and its
 * blur reported. `framed`: the control has a `variant`.
 */
export function FieldParts<P extends object>({ spec = CHOICE_CONTROL, framed = true, ...ownProps }: DropdownFieldProps & P & { readonly control: ComponentType<P>; readonly spec?: ControlSpec; readonly framed?: boolean }): ReactNode {
  const props = useFormControl(ownProps as unknown as DropdownFieldProps & P & { readonly control: ComponentType<P> }, spec, framed);
  const extras = fieldExtrasOf(props);
  const { label, description, errorMessage, invalid, validation, control: Control, ...rest } = props;
  const own = rest as ControlProps;
  const base = useId();
  const id = own.id ?? `${base}c`;
  const [inner, setInner] = useState(own.defaultValue);
  // A named field takes part even without rules, so its server errors show and clear on change as a TextField's
  // do; inside a `Field` (its `inputProps` carry the `name`) the Field shows them instead.
  const inField = use(FieldStateContext) != null;
  const tracked = validation != null || (own.name != null && !inField);
  const [errors, blur, view] = useFormField({ name: tracked ? own.name : undefined, value: own.value !== undefined ? own.value : inner, validation, disabled: own.disabled, element: () => document.getElementById(id) });
  const bad = invalid || errors.length > 0;
  const message = bad ? (errorMessage ?? (errors.length < 2 ? errors[0] : errors.map((text, i) => <div key={i}>{text}</div>))) : null;
  const error = message != null;
  const warned = view.warnings.length > 0;
  const control = (
    <Control
      aria-labelledby={label != null ? `${base}l` : undefined}
      aria-describedby={[description != null && `${base}d`, error && `${base}e`, warned && `${base}w`].filter(Boolean).join(' ') || undefined}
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
            // Focus moving into the popup (a search field), or between the parts of a Listbox, stays inside the field.
            onBlur: (event: FocusEvent<HTMLElement>) => {
              own.onBlur?.(event);
              const next = event.relatedTarget as Element | null;
              if (!next?.closest('.salmon-dropdown-popup') && !event.currentTarget.contains(next)) blur();
            },
          }
        : null)}
    />
  );
  if (label == null && description == null && !error && !warned && !extras.hasFeedback) return control;
  const caption = label != null && (
    <label className="salmon-dropdown-field-label" id={`${base}l`} onClick={focusControl}>
      {label}
    </label>
  );
  return (
    <div className="salmon-dropdown-field" data-full-width={own.fullWidth ? '' : undefined} data-size={own.size ?? 'md'} data-disabled={own.disabled ? '' : undefined} data-invalid={bad ? '' : undefined} {...viewAttrs(view, extras)}>
      {label != null && extras.tooltip != null ? (
        // Outside the <label>: the hint is not part of the control's name.
        <span className="salmon-field-label-row">
          {caption}
          <LabelTooltip>{extras.tooltip}</LabelTooltip>
        </span>
      ) : (
        caption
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
      {warned && (
        <div className="salmon-dropdown-field-warning" id={`${base}w`}>
          {view.warnings.length < 2 ? view.warnings[0] : view.warnings.map((text, i) => <div key={i}>{text}</div>)}
        </div>
      )}
    </div>
  );
}
