'use client';

import { cloneElement, use, useLayoutEffect, useRef, useState, type CSSProperties, type ReactElement, type ReactNode } from 'react';
import { FormContext } from '@salmonui/core/internal/field/context';
import { controlSpec, useFormControl } from '@salmonui/core/internal/field/form-control';
import { cx, errorContent, FieldHelp, FieldLabel, FieldStateContext, fullWidthAttr, useField, type FieldCommonProps, type FieldState, type FieldValidationText, type FieldWidthProps } from '../internal/field/field.js';

/** What a custom control receives from `Field`. */
export interface FieldRenderProps {
  /** Spread on the native element that carries the value: `id`, `name`, ARIA wiring, `ref`, `onBlur`. */
  readonly inputProps: {
    readonly id: string;
    readonly name: string | undefined;
    readonly required: boolean | undefined;
    readonly disabled: boolean | undefined;
    readonly 'aria-describedby': string | undefined;
    readonly 'aria-invalid': true | undefined;
    readonly 'aria-errormessage': string | undefined;
    readonly 'aria-required': true | undefined;
    readonly ref: (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null) => void;
    readonly onBlur: () => void;
  };
  /**
   * Spread on a component with `value` / `onChange` props (named by
   * `valueProp` and `changeProp`): both of them, `id`, `disabled`, ARIA
   * wiring and `onBlur`.
   */
  readonly controlProps: Readonly<Record<string, unknown>>;
  readonly value: unknown;
  readonly onValueChange: (value: unknown) => void;
  readonly errors: readonly string[];
  readonly warnings: readonly string[];
  readonly invalid: boolean;
  readonly validating: boolean;
}

export interface FieldProps extends FieldCommonProps, FieldWidthProps {
  /** The control: an element that receives `controlProps`, or a function. */
  readonly children: ReactElement | ((field: FieldRenderProps) => ReactNode);
  readonly name?: string | undefined;
  /** `'manual'` when the children render `FieldError` themselves. Default `'auto'`. */
  readonly errorPlacement?: 'auto' | 'manual' | undefined;
  /** Id of the control (default from `useId`); the label points at it. */
  readonly id?: string | undefined;
  /** The control's current value, for `validation` rules and `controlProps`. */
  readonly value?: unknown;
  readonly defaultValue?: unknown;
  readonly onValueChange?: ((value: unknown) => void) | undefined;
  /** Name of the control's value prop. Default `'value'`. */
  readonly valueProp?: string | undefined;
  /** Name of the control's change handler prop. Default `'onChange'`. */
  readonly changeProp?: string | undefined;
  /** The value of a change, from the arguments of `changeProp`. Default: `event.target[valueProp]`, or the first argument when it is no event. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- the control's own event arguments
  readonly getValueFromEvent?: ((...args: any[]) => unknown) | undefined;
  readonly required?: boolean | undefined;
  /**
   * `true` marks the label with the required asterisk whether or not
   * `required` is set, without native or rule validation, and sets
   * `inputProps['aria-required']`; `false` opts out under a marking `Form`.
   * Default: the `Form`'s `requiredMark`, which marks the label while the
   * control is required.
   */
  readonly requiredMark?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  readonly localeText?: FieldValidationText | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
}

const FIELD_CONTROL = controlSpec(() => undefined);

const valueOf = (arg: unknown, prop: string): unknown => {
  const target = (arg as { readonly target?: unknown } | null | undefined)?.target;
  return typeof target === 'object' && target !== null && prop in target ? (target as Record<string, unknown>)[prop] : arg;
};

/**
 * Label, description, error and validation around a custom control.
 * Every Salmon field renders the same parts itself.
 */
export function Field(ownProps: FieldProps): ReactNode {
  const props = useFormControl(ownProps, FIELD_CONTROL);
  const { children, name, valueProp = 'value', changeProp = 'onChange' } = props;
  const managed = Boolean(use(FormContext)?.values && name);
  const [inner, setInner] = useState(ownProps.defaultValue);
  const value = managed || props.value !== undefined ? props.value : inner;
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null>(null);
  const controlId = useRef('');
  // A control without `inputProps.ref` is found by its id.
  const [focusRef] = useState(() => ({
    get current(): HTMLElement | null {
      return inputRef.current ?? document.getElementById(controlId.current);
    },
  }));
  const field = useField({ ...props, value, inputRef, focusRef });
  useLayoutEffect(() => {
    controlId.current = field.inputId;
  });
  const element = typeof children === 'function' ? null : children;
  const own = (element?.props ?? {}) as Readonly<Record<string, unknown>>;
  const native = element?.type === 'input' || element?.type === 'select' || element?.type === 'textarea';

  const onValueChange = (next: unknown): void => {
    if (!managed) setInner(next);
    props.onValueChange?.(next);
  };
  const setRef = (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null): void => {
    inputRef.current = el;
  };
  const inputProps: FieldRenderProps['inputProps'] = {
    ...field.inputProps,
    'aria-required': field.inputProps['aria-required'] || props.requiredMark || undefined,
    name,
    required: props.required,
    disabled: props.disabled,
    ref: setRef,
    onBlur: field.onBlur,
  };
  const { name: _name, required: _required, ref: _ref, ...aria } = inputProps;
  const controlProps: Record<string, unknown> = {
    ...aria,
    // A native input stays controlled while it is empty.
    [valueProp]: native ? (value ?? (valueProp === 'checked' ? false : '')) : value,
    [changeProp]: (...args: unknown[]) => onValueChange(props.getValueFromEvent ? props.getValueFromEvent(...args) : valueOf(args[0], valueProp)),
  };
  const render: FieldRenderProps = {
    inputProps,
    controlProps,
    value,
    onValueChange,
    errors: field.errors,
    warnings: field.warnings,
    invalid: field.invalid,
    validating: field.validating,
  };
  let control: ReactNode;
  if (typeof children === 'function') control = children(render);
  // Nothing to connect: the element is laid out only (a row of buttons).
  else if (!name && props.label == null && value === undefined && !props.validation && props.onValueChange === undefined) control = children;
  else {
    const chained = (key: string) => (...args: unknown[]) => {
      (own[key] as ((...args: unknown[]) => void) | undefined)?.(...args);
      (controlProps[key] as (...args: unknown[]) => void)(...args);
    };
    control = cloneElement(children as ReactElement<Record<string, unknown>>, {
      ...controlProps,
      ...(native ? { name, required: props.required, ref: setRef } : null),
      disabled: own['disabled'] ?? props.disabled,
      'aria-describedby': cx(own['aria-describedby'] as string | undefined, aria['aria-describedby']) || undefined,
      onBlur: chained('onBlur'),
      [changeProp]: chained(changeProp),
    });
  }
  return (
    <FieldStateContext value={field}>
      <div className={cx('salmon-field', props.className)} style={props.style} data-size={props.size ?? 'md'} data-full-width={fullWidthAttr(props.fullWidth)} data-required-mark={props.requiredMark} {...field.rootProps}>
        <FieldLabel field={field}>{props.label}</FieldLabel>
        {control}
        <FieldHelp field={field} description={props.description} error={props.errorPlacement !== 'manual'} />
      </div>
    </FieldStateContext>
  );
}

export { useFieldContext } from '@salmonui/core/internal/field/context';

/**
 * The error part for custom layouts: renders the enclosing field's
 * error (or `children`) with the id its control points at.
 * Outside a field it is a standalone error in the same look: it renders
 * `children` (nothing while they are null or `false`) with `role="alert"`,
 * for an error that belongs to no single field.
 */
export function FieldError({ children, className, style }: { readonly children?: ReactNode; readonly className?: string; readonly style?: CSSProperties }): ReactNode {
  const field = use(FieldStateContext);
  if (!field) {
    if (children == null || children === false) return null;
    return (
      <div className={cx('salmon-field-error', className)} style={style} role="alert">
        {children}
      </div>
    );
  }
  if (!field.invalid) return null;
  return (
    <div className={cx('salmon-field-error', className)} style={style} id={field.errorId}>
      {children ?? errorContent(field)}
    </div>
  );
}

/** The description part for custom layouts. */
export function FieldDescription({ children, className, style }: { readonly children?: ReactNode; readonly className?: string; readonly style?: CSSProperties }): ReactNode {
  const field = use(FieldStateContext);
  return (
    <div className={cx('salmon-field-description', className)} style={style} id={field?.descriptionId}>
      {children}
    </div>
  );
}
