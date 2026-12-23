'use client';

import { createContext, use, useRef, type ChangeEvent, type CSSProperties, type ReactNode, type Ref } from 'react';
import { DEFAULT_VALIDATION_MESSAGES } from '@salmonui/core/validation';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { useField, type FieldCommonProps, type FieldValidationText } from '../internal/field/field.js';
import { LIST_CONTROL, useFormControl } from '@salmonui/core/internal/field/form-control';
import { useFormReset } from '@salmonui/core/internal/form';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { nativeOf, ToggleField, useIndeterminate, type CheckedChangeDetails, type ToggleFieldProps } from '../internal/toggle-field.js';
import { ChoiceGroupFrame, details, ToggleInput, ToggleRow, useChangeSource, useFirstInput, type ChangeSource, type ChoiceChangeDetails } from '../internal/toggle-input.js';

export type { CheckedChangeDetails } from '../internal/toggle-field.js';
export type { LabelPlacement } from '../internal/toggle-input.js';

/** A checkbox value; the native `value` attribute is its string form. */
export type CheckboxValue = string | number | boolean;

/** Second argument of `CheckboxGroup.onValueChange`; `item` is the toggled checkbox value (absent on reset). */
export interface CheckboxGroupChangeDetails<T extends CheckboxValue = string> extends ChoiceChangeDetails<'toggle' | 'reset'> {
  readonly item?: T | undefined;
}

/** One entry of `CheckboxGroup.options`. */
export interface CheckboxOption<T extends CheckboxValue = string> {
  /** The value the checkbox adds to the group's array. */
  readonly value: T;
  /** Label of the checkbox; default `String(value)`. */
  readonly label?: ReactNode;
  /** Disables this checkbox. */
  readonly disabled?: boolean | undefined;
  /** Class of the checkbox's root. */
  readonly className?: string | undefined;
  /** Style of the checkbox's root. */
  readonly style?: CSSProperties | undefined;
}

export interface CheckboxProps extends Omit<ToggleFieldProps, 'value'> {
  /** Submitted value when checked (default `'on'`); inside a `CheckboxGroup`, the value of the group's array. */
  readonly value?: CheckboxValue | undefined;
  /** Mixed state: `aria-checked="mixed"` and `data-indeterminate` on the server, the DOM property after mount. */
  readonly indeterminate?: boolean | undefined;
}

export interface CheckboxGroupProps<T extends CheckboxValue = string> extends FieldCommonProps {
  readonly value?: readonly T[] | undefined;
  readonly defaultValue?: readonly NoInfer<T>[] | undefined;
  readonly onValueChange?: ((value: readonly T[], details: CheckboxGroupChangeDetails<T>) => void) | undefined;
  /** Checkboxes rendered before `children`; a plain value is its own label. */
  readonly options?: readonly (T | CheckboxOption<T>)[] | undefined;
  /** Name submitted by every checkbox of the group (one entry per checked value). */
  readonly name?: string | undefined;
  readonly form?: string | undefined;
  /** At least one checkbox must be checked. */
  readonly required?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly orientation?: 'vertical' | 'horizontal' | undefined;
  readonly localeText?: FieldValidationText | undefined;
  readonly id?: string | undefined;
  readonly dir?: 'ltr' | 'rtl' | 'auto' | undefined;
  readonly children?: ReactNode;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
  /** Part classes: `root` is `className`; `label` (legend), `items`, `description`, `error`. */
  readonly classNames?: { readonly label?: string; readonly items?: string; readonly description?: string; readonly error?: string } | undefined;
  /** The `<fieldset>`. */
  readonly ref?: Ref<HTMLFieldSetElement> | undefined;
}

interface GroupContext {
  readonly value: readonly CheckboxValue[];
  readonly controlled: boolean;
  readonly toggle: (item: CheckboxValue, checked: boolean, source: CheckboxGroupChangeDetails['source']) => void;
  readonly name: string | undefined;
  readonly form: string | undefined;
  readonly disabled: boolean;
  readonly invalid: boolean;
  readonly source: ChangeSource;
}

const CheckboxGroupContext = createContext<GroupContext | null>(null);

function GroupCheckbox({ group, ...props }: CheckboxProps & { readonly group: GroupContext }): ReactNode {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const setRef = useMergedRef(props.ref, inputRef);
  const item = props.value ?? 'on';
  useIndeterminate(inputRef, props.indeterminate === true);
  return (
    <ToggleRow tooltip={props.tooltip}>
      <ToggleInput
        {...nativeOf(props)}
        type="checkbox"
        kind="checkbox"
        ref={setRef}
        name={props.name ?? group.name}
        form={props.form ?? group.form}
        value={String(item)}
        disabled={props.disabled || group.disabled}
        checked={group.value.includes(item)}
        controlled={group.controlled}
        indeterminate={props.indeterminate}
        labelPlacement={props.labelPlacement}
        aria-invalid={group.invalid ? true : undefined}
        parts={{ root: props.className, input: props.classNames?.input, label: props.classNames?.label, style: props.style }}
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          props.onChange?.(event);
          group.toggle(item, event.currentTarget.checked, group.source.take());
        }}
        onBlur={props.onBlur}
      >
        {props.children}
      </ToggleInput>
    </ToggleRow>
  );
}

/**
 * Checkbox on a native `<input type="checkbox">`,
 * labelled by its children. Inside a `CheckboxGroup` it toggles its `value`
 * in the group's array. `ref` is the input; unknown props go to the input,
 * `className` / `style` to the root.
 */
export function Checkbox(props: CheckboxProps): ReactNode {
  const group = use(CheckboxGroupContext);
  if (group) return <GroupCheckbox {...props} group={group} />;
  const value = props.value === undefined ? undefined : String(props.value);
  return <ToggleField {...props} value={value} kind="checkbox" />;
}

const EMPTY: readonly never[] = Object.freeze([]);

const optionOf = (option: CheckboxValue | CheckboxOption<CheckboxValue>): CheckboxOption<CheckboxValue> => (typeof option === 'object' ? option : { value: option });

/**
 * Several checkboxes as one array value: a `<fieldset>` named
 * by `label`, with description, error and `required` (at least one).
 */
export function CheckboxGroup<T extends CheckboxValue = string>(ownProps: CheckboxGroupProps<T>): ReactNode {
  const props = useFormControl(ownProps, LIST_CONTROL);
  const initial = useRef<readonly T[]>(props.defaultValue ?? EMPTY);
  const [value, setValue] = useControllableState<readonly T[], [CheckboxGroupChangeDetails<T>]>(props.value, initial.current, props.onValueChange, 'CheckboxGroup value');
  const rootRef = useRef<HTMLFieldSetElement | null>(null);
  const setRef = useMergedRef(props.ref, rootRef);
  const inputRef = useFirstInput(rootRef);
  const missing = props.required === true && value.length === 0 && !props.disabled;
  const localeText = useLocaleText('validation', props.localeText);
  const field = useField({
    ...props,
    localeText,
    value: value.length ? value : '',
    formValue: value,
    inputRef: inputRef as never,
    revealOnChange: true,
    extraError: missing ? (localeText?.validationRequired ?? DEFAULT_VALIDATION_MESSAGES.required) : null,
  });
  useFormReset(rootRef, () => props.value === undefined && setValue(initial.current, details(props.onValueChange, { source: 'api', reason: 'reset' })));
  const source = useChangeSource();
  const context: GroupContext = {
    value,
    controlled: props.value !== undefined,
    source,
    name: props.name,
    form: props.form,
    disabled: props.disabled === true,
    invalid: field.invalid,
    toggle: (item, checked, source) =>
      setValue((current) => (checked ? (current.includes(item as T) ? current : [...current, item as T]) : current.filter((v) => v !== item)), details(props.onValueChange, { source, reason: 'toggle', item: item as T })),
  };
  return (
    <CheckboxGroupContext value={context}>
      <ChoiceGroupFrame
        field={field}
        kind="checkbox-group"
        label={props.label}
        description={props.description}
        orientation={props.orientation}
        disabled={props.disabled}
        size={props.size}
        id={props.id}
        form={props.form}
        dir={props.dir}
        className={props.className}
        style={props.style}
        classNames={props.classNames}
        onBlur={field.onBlur}
        source={source}
        rootRef={setRef}
      >
        {props.options?.map((entry) => {
          const option = optionOf(entry);
          return (
            <Checkbox key={`${typeof option.value}:${option.value}`} value={option.value} disabled={option.disabled} className={option.className} style={option.style}>
              {option.label ?? String(option.value)}
            </Checkbox>
          );
        })}
        {props.children}
      </ChoiceGroupFrame>
    </CheckboxGroupContext>
  );
}
