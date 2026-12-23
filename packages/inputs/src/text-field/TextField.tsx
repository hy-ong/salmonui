'use client';

import { useId, useLayoutEffect, useMemo, useRef, type AriaAttributes, type ChangeEvent, type CompositionEvent, type CSSProperties, type FocusEvent, type InputHTMLAttributes, type KeyboardEvent, type ReactNode, type Ref, type TextareaHTMLAttributes } from 'react';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { useFormReset } from '@salmonui/core/internal/form';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { cx, FieldHelp, FieldLabel, FieldStateContext, fullWidthAttr, useField, type FieldCommonProps, type FieldValidationText, type FieldWidthProps } from '../internal/field/field.js';
import { TEXT_CONTROL, useFormControl } from '@salmonui/core/internal/field/form-control';
import { clearOnEscape, InputGroup, onEnter, type FieldAddonProps, type FieldAppearanceProps, type FieldVariant } from '../internal/input-group/input-group.js';

export type { FieldVariant };

/** Second argument of `onValueChange`. */
export interface TextChangeDetails {
  readonly source: 'keyboard' | 'pointer' | 'api';
  /** `'input'` typing or paste, `'clear'` clear button or Escape, `'reset'` form reset, `'trim'` `trim` on blur or submit. */
  readonly reason: 'input' | 'clear' | 'reset' | 'trim';
}

/** Second argument of `SearchField.onSearch`. */
export interface SearchDetails {
  readonly source: TextChangeDetails['source'];
  /** `'submit'` Enter or the search button, `'clear'` clear button or Escape. */
  readonly reason: 'submit' | 'clear';
}

/** Counting rule of `showCount`. */
export interface TextCountOptions {
  /** Length of a value; default its UTF-16 code units, like `maxLength`. */
  readonly measure?: ((value: string) => number) | undefined;
  /** Limit shown and marked when exceeded; longer text stays allowed. Default `maxLength`. */
  readonly max?: number | undefined;
  /** Content of the counter; default `12 / 100` in the locale's digits. */
  readonly format?: ((ctx: { readonly value: string; readonly length: number; readonly max: number | undefined }) => ReactNode) | undefined;
  /** Shortens an edited value that measures over `max`; runs after an IME composition, not during it. */
  readonly truncate?: ((value: string, max: number) => string) | undefined;
}

/** User-visible strings: `clear` names the clear button, `showPassword` the password reveal button, `search` the `SearchField` button; `validation*` keys override rule messages. */
export type TextFieldLocaleText = FieldValidationText & { readonly clear?: string; readonly showPassword?: string; readonly search?: string };

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly textField?: TextFieldLocaleText | undefined;
  }
}

interface TextBaseProps extends FieldCommonProps, FieldWidthProps, FieldAppearanceProps {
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
  /** Shows the length: inside a `TextField`, below a `TextArea`; `12 / 100` with a limit. */
  readonly showCount?: boolean | undefined;
  /** How `showCount` measures, limits and formats. */
  readonly count?: TextCountOptions | undefined;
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

export interface TextFieldProps extends TextBaseProps, FieldAddonProps, NativeInput {
  /** Input type; numbers use `NumberField`. Default `'text'`. */
  readonly type?: 'text' | 'password' | 'email' | 'tel' | 'url' | 'search' | undefined;
  /** With `type="password"`, a button that shows and hides the characters. Default `true`; other types ignore it. */
  readonly reveal?: boolean | undefined;
  /** Whether the password characters show; controlled with `onRevealedChange`. */
  readonly revealed?: boolean | undefined;
  /** Initial `revealed`. Default `false`. */
  readonly defaultRevealed?: boolean | undefined;
  readonly onRevealedChange?: ((revealed: boolean) => void) | undefined;
  /** Icon of the reveal button. */
  readonly renderRevealIcon?: ((revealed: boolean) => ReactNode) | undefined;
  /** Enter in the input, except the Enter that confirms an IME composition. */
  readonly onEnterPress?: ((event: KeyboardEvent<HTMLInputElement>) => void) | undefined;
  /** The native `<input>`. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

export interface SearchFieldProps extends Omit<TextFieldProps, 'type' | 'reveal' | 'revealed' | 'defaultRevealed' | 'onRevealedChange' | 'renderRevealIcon' | 'endAddon'> {
  /** Enter, the search button, or clearing. Not called while `loading`. */
  readonly onSearch?: ((value: string, details: SearchDetails) => void) | undefined;
  /** Shows a spinner in the search button and holds `onSearch`. */
  readonly loading?: boolean | undefined;
  /** Content of the search button, e.g. a text; `false` removes the button. Default a magnifier icon. */
  readonly searchButton?: ReactNode;
  /** Draws the search button in the primary color. */
  readonly primaryButton?: boolean | undefined;
}

export interface TextAreaProps extends TextBaseProps, NativeTextArea {
  /** Native resize handle. Default `'both'`. */
  readonly resize?: 'vertical' | 'horizontal' | 'both' | 'none' | undefined;
  /** Grows with its content: `field-sizing: content`, one `scrollHeight` read per input where unsupported. `rows` is then the minimum height in lines. */
  readonly autoResize?: boolean | undefined;
  /** With `autoResize`, the most rows it grows to (`data-max-rows`); longer content scrolls inside it. Default no limit. */
  readonly maxRows?: number | undefined;
  /** Enter in the textarea, except the Enter that confirms an IME composition. */
  readonly onEnterPress?: ((event: KeyboardEvent<HTMLTextAreaElement>) => void) | undefined;
  /** The native `<textarea>`. */
  readonly ref?: Ref<HTMLTextAreaElement> | undefined;
}

type Control = HTMLInputElement | HTMLTextAreaElement;

function useTextField<E extends Control>(props: TextBaseProps & { readonly name?: string | undefined; readonly disabled?: boolean | undefined; readonly readOnly?: boolean | undefined; readonly id?: string | undefined; readonly required?: boolean | undefined; readonly 'aria-required'?: AriaAttributes['aria-required']; readonly onChange?: ((event: ChangeEvent<E>) => void) | undefined; readonly onBlur?: ((event: FocusEvent<E>) => void) | undefined; readonly onKeyDown?: ((event: KeyboardEvent<E>) => void) | undefined; readonly onEnterPress?: ((event: KeyboardEvent<E>) => void) | undefined; readonly onCompositionEnd?: ((event: CompositionEvent<E>) => void) | undefined; readonly maxLength?: number | undefined; readonly ref?: Ref<E> | undefined }) {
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
  const { count } = props;
  const max = count?.max ?? (props.maxLength !== undefined && props.maxLength >= 0 ? props.maxLength : undefined);
  const measure = count?.measure ?? ((text: string): number => text.length);
  const truncate = count?.truncate;
  const cut = (text: string): string => (truncate && max !== undefined && measure(text) > max ? truncate(text, max) : text);
  const countId = `${useId()}count`;
  const locale = useLocale(undefined) ?? 'en-US';
  const nf = useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const counter = (className: string): ReactNode => {
    if (!props.showCount) return null;
    const length = measure(value);
    return (
      <span className={className} id={countId} data-limit={max !== undefined && length >= max ? '' : undefined} data-exceeded={max !== undefined && length > max ? '' : undefined}>
        {count?.format ? count.format({ value, length, max }) : max === undefined ? nf.format(length) : `${nf.format(length)} / ${nf.format(max)}`}
      </span>
    );
  };
  const control = {
    ...field.inputProps,
    // A `validation.required` rule or `requiredMark`; else the `aria-required` the caller passed.
    'aria-required': field.inputProps['aria-required'] || (props.requiredMark ? true : props['aria-required']),
    'aria-describedby': cx(field.inputProps['aria-describedby'], props.showCount && countId) || undefined,
    ref: setRef,
    value,
    onChange: (event: ChangeEvent<E>) => {
      props.onChange?.(event);
      const text = event.currentTarget.value;
      setValue((event.nativeEvent as InputEvent).isComposing ? text : cut(text), { source: 'keyboard', reason: 'input' });
    },
    onCompositionEnd: (event: CompositionEvent<E>) => {
      props.onCompositionEnd?.(event);
      setValue(cut(event.currentTarget.value), { source: 'keyboard', reason: 'input' });
    },
    onBlur: (event: FocusEvent<E>) => {
      props.onBlur?.(event);
      field.onBlur();
    },
    onKeyDown: (event: KeyboardEvent<E>) => {
      props.onKeyDown?.(event);
      if (clearOnEscape(event, canClear, () => setValue('', { source: 'keyboard', reason: 'clear' }))) return;
      onEnter(event, props.onEnterPress);
    },
  };
  return { field, value, control, canClear, clear, counter, inputRef, localeText };
}

const OWN = ['label', 'description', 'errorMessage', 'invalid', 'validation', 'validateOn', 'size', 'value', 'defaultValue', 'onValueChange', 'clearable', 'trim', 'startAdornment', 'endAdornment', 'localeText', 'requiredMark', 'className', 'style', 'classNames', 'ref', 'onChange', 'onBlur', 'onKeyDown', 'type', 'reveal', 'resize', 'autoResize', 'maxRows', 'showCount', 'count', 'fullWidth', 'variant', 'warning', 'startAddon', 'endAddon', 'revealed', 'defaultRevealed', 'onRevealedChange', 'renderRevealIcon', 'onEnterPress', 'onCompositionEnd'];

/** Props that go to the native element: everything the component does not own. */
function nativeOf(props: object): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(props)) if (!OWN.includes(key)) out[key] = (props as Record<string, unknown>)[key];
  return out;
}

type RevealButton = { readonly pressed: boolean; readonly onToggle: () => void; readonly icon: ReactNode } | null;

function Frame(props: TextBaseProps & FieldAddonProps & { readonly state: ReturnType<typeof useTextField<Control>>; readonly children: ReactNode; readonly multiline?: boolean; readonly revealButton?: RevealButton; readonly counter?: ReactNode }): ReactNode {
  const { state, classNames } = props;
  return (
    <FieldStateContext value={state.field}>
      <div className={cx('salmon-field salmon-text-field', props.className)} style={props.style} data-size={props.size ?? 'md'} data-full-width={fullWidthAttr(props.fullWidth)} data-required-mark={props.requiredMark} {...state.field.rootProps} data-warning={props.warning ? '' : state.field.rootProps['data-warning']}>
        <FieldLabel field={state.field} className={classNames?.label}>{props.label}</FieldLabel>
        <InputGroup
          size={props.size}
          start={props.startAdornment}
          end={props.endAdornment}
          clear={state.canClear ? { label: state.localeText?.clear ?? 'Clear', onClear: state.clear } : null}
          reveal={props.revealButton ? { ...props.revealButton, label: state.localeText?.showPassword ?? 'Show password', controls: state.field.inputId } : null}
          multiline={props.multiline}
          variant={props.variant}
          startAddon={props.startAddon}
          endAddon={props.endAddon}
          className={classNames?.group}
        >
          {props.children}
        </InputGroup>
        {props.counter}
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
  const props = useFormControl(ownProps, TEXT_CONTROL, true);
  const state = useTextField<HTMLInputElement>(props);
  const [visible, setVisible] = useControllableState(props.revealed, props.defaultRevealed ?? false, props.onRevealedChange, 'TextField revealed');
  // Hidden when disabled, like the clear button; read-only fields keep it (viewing changes nothing).
  const revealButton = props.type === 'password' && props.reveal !== false && !props.disabled ? { pressed: visible, onToggle: () => setVisible((v) => !v), icon: props.renderRevealIcon?.(visible) } : null;
  return (
    <Frame {...props} state={state as never} revealButton={revealButton}>
      <input {...nativeOf(props)} {...state.control} type={revealButton && visible ? 'text' : (props.type ?? 'text')} className={cx('salmon-input', props.classNames?.input)} />
      {state.counter('salmon-text-field-count')}
    </Frame>
  );
}

/**
 * Search input: a `TextField` of `type="search"` with an attached search
 * button. Enter, the button and clearing call `onSearch`.
 */
export function SearchField({ onSearch, loading, searchButton, primaryButton, ...ownProps }: SearchFieldProps): ReactNode {
  const props = useFormControl(ownProps, TEXT_CONTROL, true);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const setRef = useMergedRef(props.ref, inputRef);
  const localeText = useLocaleText('textField', props.localeText);
  const search = (value: string, details: SearchDetails): void => {
    if (!loading) onSearch?.(value, details);
  };
  const label = localeText?.search ?? 'Search';
  const custom = searchButton !== undefined && searchButton !== null && searchButton !== true;
  const button =
    searchButton === false ? undefined : (
      <button
        type="button"
        className="salmon-text-field-search"
        data-primary={primaryButton ? '' : undefined}
        disabled={props.disabled}
        aria-label={custom && typeof searchButton === 'string' ? undefined : label}
        aria-busy={loading ? true : undefined}
        onClick={(event) => search(inputRef.current?.value ?? '', { source: event.detail === 0 ? 'keyboard' : 'pointer', reason: 'submit' })}
      >
        {loading ? <span className="salmon-text-field-spinner" aria-hidden="true" /> : null}
        {custom ? searchButton : loading ? null : <span className="salmon-text-field-search-icon" aria-hidden="true" />}
      </button>
    );
  return (
    <TextField
      enterKeyHint="search"
      {...props}
      type="search"
      className={cx('salmon-text-field-searchbox', props.className)}
      ref={setRef}
      endAddon={button}
      onValueChange={(value, details) => {
        props.onValueChange?.(value, details);
        if (details.reason === 'clear') search(value, { source: details.source, reason: 'clear' });
      }}
      onEnterPress={(event) => {
        props.onEnterPress?.(event);
        if (!props.readOnly) search(event.currentTarget.value, { source: 'keyboard', reason: 'submit' });
      }}
    />
  );
}

/**
 * Multi-line text input (TextBox `multiline`): a native
 * `<textarea>`. `ref` is the textarea.
 */
export function TextArea(ownProps: TextAreaProps): ReactNode {
  const props = useFormControl(ownProps, TEXT_CONTROL, true);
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
  return (
    <Frame {...props} state={state as never} multiline counter={state.counter('salmon-text-area-count')}>
      <textarea
        {...nativeOf(props)}
        {...state.control}
        className={cx('salmon-input salmon-text-area', props.classNames?.input)}
        data-resize={props.resize ?? 'both'}
        data-auto-resize={autoResize ? '' : undefined}
        data-max-rows={maxRows}
        style={maxRows === undefined && minRows === undefined ? undefined : (vars as CSSProperties)}
      />
    </Frame>
  );
}
