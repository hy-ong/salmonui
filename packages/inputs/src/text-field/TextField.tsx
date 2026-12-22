'use client';

import { useId, useLayoutEffect, useMemo, useRef, useState, type AriaAttributes, type ChangeEvent, type CSSProperties, type FocusEvent, type InputHTMLAttributes, type KeyboardEvent, type ReactNode, type Ref, type TextareaHTMLAttributes } from 'react';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { useFormReset } from '@salmonui/core/internal/form';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { cx, FieldHelp, FieldLabel, FieldStateContext, fullWidthAttr, useField, type FieldCommonProps, type FieldValidationText, type FieldWidthProps } from '../internal/field/field.js';
import { TEXT_CONTROL, useFormControl } from '@salmonui/core/internal/field/form-control';
import { clearOnEscape, InputGroup } from '../internal/input-group/input-group.js';

/** Second argument of `onValueChange`. */
export interface TextChangeDetails {
  readonly source: 'keyboard' | 'pointer' | 'api';
  /** `'input'` typing or paste, `'clear'` clear button or Escape, `'reset'` form reset, `'trim'` `trim` on blur or submit. */
  readonly reason: 'input' | 'clear' | 'reset' | 'trim';
}

/** User-visible strings: `clear` names the clear button, `showPassword` the password reveal button; `validation*` keys override rule messages. */
export type TextFieldLocaleText = FieldValidationText & { readonly clear?: string; readonly showPassword?: string };

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly textField?: TextFieldLocaleText | undefined;
  }
}

interface TextBaseProps extends FieldCommonProps, FieldWidthProps {
  readonly value?: string | undefined;
  readonly defaultValue?: string | undefined;
  readonly onValueChange?: ((value: string, details: TextChangeDetails) => void) | undefined;
  /** Shows a clear button while there is a value; Escape clears too. */
  readonly clearable?: boolean | undefined;
  /**
   * Removes leading and trailing whitespace from the value on blur and
   * before a `Form` submit validates (`onValueChange` with reason
   * `'trim'`), so the rules and the submitted data see the trimmed value.
   * Default `false`.
   */
  readonly trim?: boolean | undefined;
  readonly startAdornment?: ReactNode;
  readonly endAdornment?: ReactNode;
  readonly localeText?: TextFieldLocaleText | undefined;
  /**
   * `true` marks the label with the required asterisk
   * (`@salmonui/inputs/form/styles.css`) and sets `aria-required` on the
   * control, without the native `required` constraint, also outside a
   * `Form`; `false` opts out under a `Form requiredMark`. Default: the
   * `Form`'s, which marks the label while the field is `required`.
   */
  readonly requiredMark?: boolean | undefined;
  /** Root class and style (the input gets every other prop). */
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
  /** Part classes: `root` is `className`; `group`, `input`, `label`, `description`, `error`. */
  readonly classNames?: { readonly group?: string; readonly input?: string; readonly label?: string; readonly description?: string; readonly error?: string } | undefined;
}

type NativeInput = Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'size' | 'type' | 'className' | 'style' | 'children'>;
type NativeTextArea = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue' | 'className' | 'style' | 'children'>;

export interface TextFieldProps extends TextBaseProps, NativeInput {
  /** Input type; numbers use `NumberField`. Default `'text'`. */
  readonly type?: 'text' | 'password' | 'email' | 'tel' | 'url' | 'search' | undefined;
  /** With `type="password"`, a button that shows and hides the characters. Default `true`; other types ignore it. */
  readonly reveal?: boolean | undefined;
  /** The native `<input>`. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

export interface TextAreaProps extends TextBaseProps, NativeTextArea {
  /** Native resize handle. Default `'both'`. */
  readonly resize?: 'vertical' | 'horizontal' | 'both' | 'none' | undefined;
  /** Grows with its content: `field-sizing: content`, one `scrollHeight` read per input where unsupported. `rows` is then the minimum height in lines. */
  readonly autoResize?: boolean | undefined;
  /** With `autoResize`, the most rows it grows to (`data-max-rows`); longer content scrolls inside it. Default no limit. */
  readonly maxRows?: number | undefined;
  /** Shows the length below the field, `12 / 100` with a `maxLength`; counted in UTF-16 code units like `maxLength`. */
  readonly showCount?: boolean | undefined;
  /** The native `<textarea>`. */
  readonly ref?: Ref<HTMLTextAreaElement> | undefined;
}

type Control = HTMLInputElement | HTMLTextAreaElement;

function useTextField<E extends Control>(props: TextBaseProps & { readonly name?: string | undefined; readonly disabled?: boolean | undefined; readonly readOnly?: boolean | undefined; readonly id?: string | undefined; readonly required?: boolean | undefined; readonly 'aria-required'?: AriaAttributes['aria-required']; readonly onChange?: ((event: ChangeEvent<E>) => void) | undefined; readonly onBlur?: ((event: FocusEvent<E>) => void) | undefined; readonly onKeyDown?: ((event: KeyboardEvent<E>) => void) | undefined; readonly ref?: Ref<E> | undefined }) {
  const initial = useRef(props.defaultValue ?? '');
  const [value, setValue] = useControllableState<string, [TextChangeDetails]>(props.value, initial.current, props.onValueChange, 'TextField value');
  const inputRef = useRef<E | null>(null);
  const setRef = useMergedRef(props.ref, inputRef);
  const localeText = useLocaleText('textField', props.localeText);
  const commit = props.trim && !props.readOnly && !props.disabled
    ? (): string => {
        // The native value is current even when a blur already trimmed it this render.
        const current = inputRef.current?.value ?? value;
        const trimmed = current.trim();
        if (trimmed !== current) {
          // The native value too, so the FormData of this submit has it.
          if (inputRef.current) inputRef.current.value = trimmed;
          setValue(trimmed, { source: 'api', reason: 'trim' });
        }
        return trimmed;
      }
    : undefined;
  const field = useField({ ...props, localeText, value, inputRef, commit });
  // A controlled value belongs to the parent: a form reset leaves it alone.
  useFormReset(inputRef, () => props.value === undefined && setValue(initial.current, { source: 'api', reason: 'reset' }));
  const clear = (): void => {
    setValue('', { source: 'pointer', reason: 'clear' });
    inputRef.current?.focus();
  };
  const canClear = props.clearable === true && value !== '' && !props.disabled && !props.readOnly;
  const control = {
    ...field.inputProps,
    // A `validation.required` rule or `requiredMark`; else the `aria-required` the caller passed.
    'aria-required': field.inputProps['aria-required'] || (props.requiredMark ? true : props['aria-required']),
    ref: setRef,
    value,
    onChange: (event: ChangeEvent<E>) => {
      props.onChange?.(event);
      setValue(event.currentTarget.value, { source: 'keyboard', reason: 'input' });
    },
    onBlur: (event: FocusEvent<E>) => {
      props.onBlur?.(event);
      field.onBlur();
    },
    onKeyDown: (event: KeyboardEvent<E>) => {
      props.onKeyDown?.(event);
      if (clearOnEscape(event, canClear, () => setValue('', { source: 'keyboard', reason: 'clear' }))) return;
    },
  };
  return { field, value, control, canClear, clear, inputRef, localeText };
}

const OWN = ['label', 'description', 'errorMessage', 'invalid', 'validation', 'validateOn', 'size', 'value', 'defaultValue', 'onValueChange', 'clearable', 'trim', 'startAdornment', 'endAdornment', 'localeText', 'requiredMark', 'className', 'style', 'classNames', 'ref', 'onChange', 'onBlur', 'onKeyDown', 'type', 'reveal', 'resize', 'autoResize', 'maxRows', 'showCount', 'fullWidth'];

/** Props that go to the native element: everything the component does not own. */
function nativeOf(props: object): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(props)) if (!OWN.includes(key)) out[key] = (props as Record<string, unknown>)[key];
  return out;
}

type RevealButton = { readonly pressed: boolean; readonly onToggle: () => void } | null;

function Frame(props: TextBaseProps & { readonly state: ReturnType<typeof useTextField<Control>>; readonly children: ReactNode; readonly multiline?: boolean; readonly revealButton?: RevealButton; readonly count?: ReactNode }): ReactNode {
  const { state, classNames } = props;
  return (
    <FieldStateContext value={state.field}>
      <div className={cx('salmon-field salmon-text-field', props.className)} style={props.style} data-size={props.size ?? 'md'} data-full-width={fullWidthAttr(props.fullWidth)} data-required-mark={props.requiredMark} {...state.field.rootProps}>
        <FieldLabel field={state.field} className={classNames?.label}>{props.label}</FieldLabel>
        <InputGroup
          size={props.size}
          start={props.startAdornment}
          end={props.endAdornment}
          clear={state.canClear ? { label: state.localeText?.clear ?? 'Clear', onClear: state.clear } : null}
          reveal={props.revealButton ? { ...props.revealButton, label: state.localeText?.showPassword ?? 'Show password', controls: state.field.inputId } : null}
          multiline={props.multiline}
          className={classNames?.group}
        >
          {props.children}
        </InputGroup>
        {props.count}
        <FieldHelp field={state.field} description={props.description} classNames={classNames} />
      </div>
    </FieldStateContext>
  );
}

/**
 * Single-line text input: a native `<input>` with label,
 * description, validation, adornments, an optional clear button and, for
 * passwords, a show / hide button. `ref` is the input; unknown props go to
 * the input, `className` / `style` to the root.
 */
export function TextField(ownProps: TextFieldProps): ReactNode {
  const props = useFormControl(ownProps, TEXT_CONTROL);
  const state = useTextField<HTMLInputElement>(props);
  const [visible, setVisible] = useState(false);
  // Hidden when disabled, like the clear button; read-only fields keep it (viewing changes nothing).
  const revealButton = props.type === 'password' && props.reveal !== false && !props.disabled ? { pressed: visible, onToggle: () => setVisible((v) => !v) } : null;
  return (
    <Frame {...props} state={state as never} revealButton={revealButton}>
      <input {...nativeOf(props)} {...state.control} type={revealButton && visible ? 'text' : (props.type ?? 'text')} className={cx('salmon-input', props.classNames?.input)} />
    </Frame>
  );
}

/**
 * Multi-line text input (TextBox `multiline`): a native
 * `<textarea>`. `ref` is the textarea.
 */
export function TextArea(ownProps: TextAreaProps): ReactNode {
  const props = useFormControl(ownProps, TEXT_CONTROL);
  const state = useTextField<HTMLTextAreaElement>(props);
  const { inputRef, value } = state;
  const autoResize = props.autoResize === true;
  const maxRows = autoResize && props.maxRows !== undefined && props.maxRows > 0 ? props.maxRows : undefined;
  // field-sizing: content ignores `rows`; the stylesheet keeps it as the minimum height.
  const minRows = autoResize && props.rows !== undefined && props.rows > 0 ? props.rows : undefined;
  const vars: Record<string, number> = {};
  if (maxRows !== undefined) vars['--salmon-text-area-max-rows'] = maxRows;
  if (minRows !== undefined) vars['--salmon-text-area-rows'] = minRows;
  // fallback: one scrollHeight read, then one write, after each value change
  // (the `maxRows` cap is the stylesheet's max-block-size on both paths).
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!autoResize || !el || (typeof CSS !== 'undefined' && CSS.supports('field-sizing', 'content'))) return;
    el.style.blockSize = 'auto';
    el.style.blockSize = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px`;
  }, [autoResize, value, inputRef]);
  const countId = `${useId()}count`;
  const locale = useLocale(undefined) ?? 'en-US';
  const nf = useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const max = props.maxLength !== undefined && props.maxLength >= 0 ? props.maxLength : undefined;
  const count = props.showCount ? (
    <div className="salmon-text-area-count" id={countId} data-limit={max !== undefined && value.length >= max ? '' : undefined}>
      {max === undefined ? nf.format(value.length) : `${nf.format(value.length)} / ${nf.format(max)}`}
    </div>
  ) : null;
  return (
    <Frame {...props} state={state as never} multiline count={count}>
      <textarea
        {...nativeOf(props)}
        {...state.control}
        aria-describedby={props.showCount ? cx(state.control['aria-describedby'], countId) : state.control['aria-describedby']}
        className={cx('salmon-input salmon-text-area', props.classNames?.input)}
        data-resize={props.resize ?? 'both'}
        data-auto-resize={autoResize ? '' : undefined}
        data-max-rows={maxRows}
        style={maxRows === undefined && minRows === undefined ? undefined : (vars as CSSProperties)}
      />
    </Frame>
  );
}
