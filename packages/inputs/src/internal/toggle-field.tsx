'use client';

// Standalone two-state field shared by Checkbox and Switch: label, description,
// error, form reset and the `checked` triad around a `ToggleInput`.

import { useLayoutEffect, useRef, type ChangeEvent, type CSSProperties, type FocusEvent, type InputHTMLAttributes, type MouseEvent, type ReactNode, type Ref, type RefObject } from 'react';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { cx, FieldHelp, FieldStateContext, useField, type FieldCommonProps, type FieldValidationText } from './field/field.js';
import { controlSpec, useFormControl } from '@salmonui/core/internal/field/form-control';
import { useFormReset } from '@salmonui/core/internal/form';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { details, ToggleInput, ToggleRow, useChangeSource, type ChoiceChangeDetails, type LabelPlacement } from './toggle-input.js';

/** Second argument of `onCheckedChange`: `reason` is `'toggle'` (click, Space) or `'reset'` (form reset). */
export type CheckedChangeDetails = ChoiceChangeDetails<'toggle' | 'reset'>;

type NativeToggle = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'defaultChecked' | 'size' | 'children' | 'className' | 'style' | 'value'>;

/** Props of a standalone two-state field (Checkbox, Switch). */
export interface ToggleFieldProps extends Omit<FieldCommonProps, 'label'>, NativeToggle {
  readonly checked?: boolean | undefined;
  readonly defaultChecked?: boolean | undefined;
  readonly onCheckedChange?: ((checked: boolean, details: CheckedChangeDetails) => void) | undefined;
  /** Submitted value when checked (native, default `'on'`). */
  readonly value?: string | undefined;
  /** Label text (rendered in a real `<label for>`). */
  readonly children?: ReactNode;
  /** Label before (`'start'`) or after (`'end'`, default) the control. */
  readonly labelPlacement?: LabelPlacement | undefined;
  readonly localeText?: FieldValidationText | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
  /** Part classes: `root` is `className`; `input`, `label`, `description`, `error`. */
  readonly classNames?: { readonly input?: string; readonly label?: string; readonly description?: string; readonly error?: string } | undefined;
  /** The native `<input type="checkbox">`. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

const OWN = ['label', 'description', 'errorMessage', 'invalid', 'validation', 'validateOn', 'size', 'checked', 'defaultChecked', 'onCheckedChange', 'indeterminate', 'children', 'labelPlacement', 'localeText', 'className', 'style', 'classNames', 'ref', 'onChange', 'onBlur', 'group', 'thumbIcon', 'loading', 'checkedContent', 'uncheckedContent', 'tooltip', 'hasFeedback', 'normalize', 'preserve'];

/** Props that go to the native input: everything the component does not own. */
export function nativeOf(props: object): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(props)) if (!OWN.includes(key)) out[key] = (props as Record<string, unknown>)[key];
  return out;
}

/** Sets the `indeterminate` DOM property after every commit (the server markup carries `aria-checked="mixed"`). */
export function useIndeterminate(ref: RefObject<HTMLInputElement | null>, indeterminate: boolean): void {
  useLayoutEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  });
}

/** Keeps the checked state of a busy control: the native `disabled` would drop the focus and the submitted value. */
const refuse = (event: MouseEvent): void => event.preventDefault();

const CHECKED_CONTROL = controlSpec(() => false, 'checked', 'defaultChecked', 'onCheckedChange');

/** A standalone checkbox-backed field. Checkbox and Switch render it. */
export function ToggleField({ kind, busy, indeterminate, extra, trackContent, ...ownProps }: ToggleFieldProps & { readonly kind: 'checkbox' | 'switch'; readonly busy?: boolean | undefined; readonly indeterminate?: boolean | undefined; readonly extra?: ReactNode; readonly trackContent?: ReactNode }): ReactNode {
  const props = useFormControl(ownProps, CHECKED_CONTROL);
  const initial = useRef(props.defaultChecked ?? false);
  const [checked, setChecked] = useControllableState<boolean, [CheckedChangeDetails]>(props.checked, initial.current, props.onCheckedChange, `${kind} checked`);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const setRef = useMergedRef(props.ref, inputRef);
  const field = useField({ ...props, label: props.children, value: checked ? true : '', inputRef, revealOnChange: true });
  const source = useChangeSource();
  useIndeterminate(inputRef, indeterminate === true);
  useFormReset(inputRef, () => props.checked === undefined && setChecked(initial.current, details(props.onCheckedChange, { source: 'api', reason: 'reset' })));
  return (
    <FieldStateContext value={field}>
      <div className={cx('salmon-field', `salmon-${kind}`, props.className)} style={props.style} data-size={props.size ?? 'md'} {...field.rootProps} onPointerDown={source.onPointerDown} onKeyDown={source.onKeyDown}>
        <ToggleRow tooltip={field.tooltip} feedback={field.rootProps['data-feedback'] === ''}>
          <ToggleInput
            {...nativeOf(props)}
            {...field.inputProps}
            {...(busy ? { 'aria-busy': true, 'aria-disabled': true, onClick: refuse } : null)}
            type="checkbox"
            kind={kind}
            role={kind === 'switch' ? 'switch' : props.role}
            ref={setRef}
            checked={checked}
            controlled={props.checked !== undefined}
            indeterminate={indeterminate}
            labelPlacement={props.labelPlacement}
            parts={{ input: props.classNames?.input, label: props.classNames?.label }}
            extra={extra}
            trackContent={trackContent}
            onChange={(event: ChangeEvent<HTMLInputElement>) => {
              // React reports the change of a click even when the click is refused.
              if (busy) return;
              props.onChange?.(event);
              setChecked(event.currentTarget.checked, details(props.onCheckedChange, { source: source.take(), reason: 'toggle' }));
            }}
            onBlur={(event: FocusEvent<HTMLInputElement>) => {
              props.onBlur?.(event);
              field.onBlur();
            }}
          >
            {props.children}
          </ToggleInput>
        </ToggleRow>
        <FieldHelp field={field} description={props.description} classNames={props.classNames} />
      </div>
    </FieldStateContext>
  );
}
