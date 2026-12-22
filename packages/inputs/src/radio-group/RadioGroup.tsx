'use client';

import { createContext, use, useId, useRef, type ChangeEvent, type CSSProperties, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { fullWidthAttr, useField, type FieldCommonProps, type FieldValidationText, type FieldWidthProps } from '../internal/field/field.js';
import { NULL_CONTROL, useFormControl } from '@salmonui/core/internal/field/form-control';
import { useFormReset } from '@salmonui/core/internal/form';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { ChoiceGroupFrame, details, ToggleInput, useChangeSource, useFirstInput, type ChangeSource, type ChoiceChangeDetails, type LabelPlacement } from '../internal/toggle-input.js';

export type { LabelPlacement } from '../internal/toggle-input.js';

/** Second argument of `onValueChange`: `reason` is `'select'` (click, arrow keys, Space) or `'reset'` (form reset). */
export type RadioChangeDetails = ChoiceChangeDetails<'select' | 'reset'>;

/** A radio value; the native `value` attribute is its string form. */
export type RadioValue = string | number | boolean;

/** One entry of `RadioGroup.options`. */
export interface RadioOption<T extends RadioValue = string> {
  /** The value the radio selects. */
  readonly value: T;
  /** Label of the radio; default `String(value)`. */
  readonly label?: ReactNode;
  /** Disables this radio. */
  readonly disabled?: boolean | undefined;
  /** Class of the radio's root. */
  readonly className?: string | undefined;
  /** Style of the radio's root. */
  readonly style?: CSSProperties | undefined;
}

export interface RadioGroupProps<T extends RadioValue = string> extends FieldCommonProps, FieldWidthProps {
  /** Selected value; `null` selects nothing. */
  readonly value?: T | null | undefined;
  readonly defaultValue?: NoInfer<T> | null | undefined;
  readonly onValueChange?: ((value: T, details: RadioChangeDetails) => void) | undefined;
  /** Radios rendered before `children`; a plain value is its own label. */
  readonly options?: readonly (T | RadioOption<T>)[] | undefined;
  /** `'button'` draws the radios as one segmented control. Default `'radio'`. */
  readonly appearance?: 'radio' | 'button' | undefined;
  /** Submitted name. Without it the radios share a generated name and are not submitted. */
  readonly name?: string | undefined;
  readonly form?: string | undefined;
  readonly required?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  /** Radios ignore changes but stay focusable (`aria-readonly`). */
  readonly readOnly?: boolean | undefined;
  /** Default `'vertical'`; `'horizontal'` with `appearance="button"`. */
  readonly orientation?: 'vertical' | 'horizontal' | undefined;
  /** Label placement of every radio. Default `'end'`. */
  readonly labelPlacement?: LabelPlacement | undefined;
  readonly localeText?: FieldValidationText | undefined;
  readonly id?: string | undefined;
  readonly dir?: 'ltr' | 'rtl' | 'auto' | undefined;
  readonly children?: ReactNode;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
  /** Part classes: `root` is `className`; `label` (legend), `items`, `description`, `error`. */
  readonly classNames?: { readonly label?: string; readonly items?: string; readonly description?: string; readonly error?: string } | undefined;
  /** The `<fieldset role="radiogroup">`. */
  readonly ref?: Ref<HTMLFieldSetElement> | undefined;
}

type NativeRadio = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'children' | 'className' | 'style' | 'value'>;

export interface RadioProps extends NativeRadio {
  /** The value this radio selects. */
  readonly value: RadioValue;
  /** Label text. */
  readonly children?: ReactNode;
  readonly labelPlacement?: LabelPlacement | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
  readonly classNames?: { readonly input?: string; readonly label?: string } | undefined;
  /** The native `<input type="radio">`. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

interface GroupContext {
  readonly value: RadioValue | null;
  readonly controlled: boolean;
  readonly select: (value: RadioValue, source: RadioChangeDetails['source']) => void;
  readonly name: string;
  readonly form: string | undefined;
  readonly required: boolean;
  readonly disabled: boolean;
  readonly readOnly: boolean;
  readonly invalid: boolean;
  readonly labelPlacement: LabelPlacement | undefined;
  readonly source: ChangeSource;
}

const RadioGroupContext = createContext<GroupContext | null>(null);

const OWN = ['value', 'children', 'labelPlacement', 'className', 'style', 'classNames', 'ref', 'onChange'];

/**
 * One radio. Inside a `RadioGroup` it
 * takes the group's name and selection; outside it is a plain native radio
 * grouped by its own `name` (`checked` / `defaultChecked` are native).
 */
export function Radio(props: RadioProps): ReactNode {
  const group = use(RadioGroupContext);
  const native: Record<string, unknown> = {};
  for (const key of Object.keys(props)) if (!OWN.includes(key)) native[key] = (props as unknown as Record<string, unknown>)[key];
  const inGroup = group
    ? {
        name: group.name,
        form: group.form,
        required: group.required || undefined,
        checked: group.value === props.value,
        disabled: props.disabled || group.disabled,
        'aria-invalid': group.invalid ? true : undefined,
      }
    : null;
  return (
    <ToggleInput
      {...native}
      {...inGroup}
      type="radio"
      kind="radio"
      ref={props.ref}
      controlled={group ? group.controlled : props.checked !== undefined}
      value={String(props.value)}
      labelPlacement={props.labelPlacement ?? group?.labelPlacement}
      parts={{ root: props.className, input: props.classNames?.input, label: props.classNames?.label, style: props.style }}
      onChange={(event: ChangeEvent<HTMLInputElement>) => {
        props.onChange?.(event);
        if (group && event.currentTarget.checked) group.select(props.value, group.source.take());
      }}
    >
      {props.children}
    </ToggleInput>
  );
}

const optionOf = (option: RadioValue | RadioOption<RadioValue>): RadioOption<RadioValue> => (typeof option === 'object' ? option : { value: option });

/**
 * Radio group: a `<fieldset role="radiogroup">` named by
 * `label` around native radios that share one `name`, so the browser
 * provides the single Tab stop and arrow-key selection.
 */
export function RadioGroup<T extends RadioValue = string>(ownProps: RadioGroupProps<T>): ReactNode {
  const props = useFormControl(ownProps, NULL_CONTROL);
  const button = props.appearance === 'button';
  const initial = useRef<T | null>(props.defaultValue ?? null);
  const [value, setValue] = useControllableState<T | null, [RadioChangeDetails]>(props.value, initial.current, props.onValueChange as never, 'RadioGroup value');
  const rootRef = useRef<HTMLFieldSetElement | null>(null);
  const setRef = useMergedRef(props.ref, rootRef);
  const inputRef = useFirstInput(rootRef);
  const generated = useId();
  const source = useChangeSource();
  const field = useField({ ...props, value: value ?? '', inputRef: inputRef as never, revealOnChange: true });
  useFormReset(rootRef, () => props.value === undefined && setValue(initial.current, details(props.onValueChange, { source: 'api', reason: 'reset' })));
  const context: GroupContext = {
    value,
    controlled: props.value !== undefined,
    name: props.name ?? generated,
    // Without a name the radios leave the form (`form=""` matches no form): nothing is submitted under the generated name.
    form: props.form ?? (props.name === undefined ? '' : undefined),
    required: props.required === true,
    disabled: props.disabled === true,
    readOnly: props.readOnly === true,
    invalid: field.invalid,
    labelPlacement: props.labelPlacement,
    source,
    // Read-only: the controlled `checked` puts the native selection back.
    select: (next, source) => (props.readOnly ? undefined : setValue(next as T, details(props.onValueChange, { source, reason: 'select' }))),
  };
  return (
    <RadioGroupContext value={context}>
      <ChoiceGroupFrame
        field={field}
        kind="radio-group"
        role="radiogroup"
        label={props.label}
        description={props.description}
        orientation={props.orientation ?? (button ? 'horizontal' : undefined)}
        disabled={props.disabled}
        required={props.required}
        readOnly={props.readOnly}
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
        itemsProps={{ 'data-appearance': button ? 'button' : undefined, 'data-full-width': fullWidthAttr(props.fullWidth) }}
      >
        {props.options?.map((entry) => {
          const option = optionOf(entry);
          return (
            <Radio key={`${typeof option.value}:${option.value}`} value={option.value} disabled={option.disabled} className={option.className} style={option.style}>
              {option.label ?? String(option.value)}
            </Radio>
          );
        })}
        {props.children}
      </ChoiceGroupFrame>
    </RadioGroupContext>
  );
}
