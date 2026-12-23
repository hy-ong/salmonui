'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent, type InputHTMLAttributes, type KeyboardEvent, type ReactNode, type Ref } from 'react';
import { formatValue, parseNumber } from '@salmonui/core/format';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { cx, FieldHelp, FieldLabel, FieldStateContext, fullWidthAttr, useField, type FieldCommonProps, type FieldValidationText, type FieldWidthProps } from '../internal/field/field.js';
import { NULL_CONTROL, useFormControl } from '@salmonui/core/internal/field/form-control';
import { useFormReset } from '@salmonui/core/internal/form';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { DEFAULT_VALIDATION_MESSAGES as MESSAGES } from '@salmonui/core/validation';
import { clearOnEscape, InputGroup, onEnter, type FieldAddonProps, type FieldAppearanceProps } from '../internal/input-group/input-group.js';
import { usePressRepeat } from '@salmonui/core/internal/press';
import { addSteps, compareDecimals, fractionDigits, roundDecimal, shiftDecimal, toDecimal } from './decimal.js';

/** Second argument of `onValueChange`. */
export interface NumberChangeDetails {
  readonly source: 'keyboard' | 'pointer' | 'wheel' | 'api';
  readonly reason: 'input' | 'increment' | 'decrement' | 'clamp' | 'clear' | 'reset';
  /** The value as the blurred field shows it. */
  readonly formattedValue: string;
}

/** Second argument of `onStep`. */
export interface NumberStepDetails {
  readonly direction: 'up' | 'down';
  /** The distance asked for: `step`, or ten steps with a Page key. */
  readonly offset: number;
  readonly source: Exclude<NumberChangeDetails['source'], 'api'>;
}

/** Value type of a `NumberField`: a decimal string with `stringMode`, else a number. */
export type NumberFieldValue<S extends boolean = false> = S extends true ? string : number;

/** User-visible strings of NumberField. */
export type NumberFieldLocaleText = FieldValidationText & { readonly increment?: string; readonly decrement?: string; readonly clear?: string };

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly numberField?: NumberFieldLocaleText | undefined;
  }
}

type NativeInput = Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'size' | 'type' | 'className' | 'style' | 'children' | 'min' | 'max' | 'step'>;

export interface NumberFieldProps<S extends boolean = false> extends FieldCommonProps, FieldWidthProps, FieldAppearanceProps, FieldAddonProps, NativeInput {
  /** Values are decimal strings of any length, computed exactly (`'0.1234567890123456789'`). Default `false`. */
  readonly stringMode?: S | undefined;
  readonly value?: NumberFieldValue<S> | null | undefined;
  readonly defaultValue?: NumberFieldValue<S> | null | undefined;
  readonly onValueChange?: ((value: NumberFieldValue<S> | null, details: NumberChangeDetails) => void) | undefined;
  /** Lowest value; a decimal string keeps its precision with `stringMode`. */
  readonly min?: number | string | undefined;
  /** Highest value; a decimal string keeps its precision with `stringMode`. */
  readonly max?: number | string | undefined;
  /** Arrow keys and the stepper change the value by `step`; Page keys by ten steps. Default 1. */
  readonly step?: number | string | undefined;
  /** After an arrow key, Page key, stepper button or wheel step, also one a limit held back. */
  readonly onStep?: ((value: NumberFieldValue<S>, details: NumberStepDetails) => void) | undefined;
  /** `false`: arrow, Page, Home and End keys leave the value. Default true. */
  readonly keyboard?: boolean | undefined;
  /** Text of a value, instead of `formatOptions` and `format`. It also writes the focused text (`editing`) when `parseValue`, or without it the locale's number parsing, reads that text back as the same value. */
  readonly formatValue?: ((value: NumberFieldValue<S>, ctx: { readonly editing: boolean }) => string) | undefined;
  /** Reads typed text: the value, `null` for empty, `NaN` for text that is not a number. */
  readonly parseValue?: ((text: string) => number | string | null) | undefined;
  /** Increment and decrement buttons. Default true. */
  readonly showStepper?: boolean | undefined;
  /** `'end'` stacks the buttons at the end; `'sides'` puts decrement before and increment after the centered value. Default `'end'`. */
  readonly stepperPlacement?: 'end' | 'sides' | undefined;
  /** Icon of the increment button. */
  readonly incrementIcon?: ReactNode;
  /** Icon of the decrement button. */
  readonly decrementIcon?: ReactNode;
  /** Enter in the input, except the Enter that confirms an IME composition. */
  readonly onEnterPress?: ((event: KeyboardEvent<HTMLInputElement>) => void) | undefined;
  /** `Intl.NumberFormat` options of the blurred text. */
  readonly formatOptions?: Intl.NumberFormatOptions | undefined;
  /** A Data Grid `column.format` preset or pattern instead (`'n2'`, `'C2'`, `'P1'`, `'#,##0.00'`). */
  readonly format?: string | undefined;
  /** ISO 4217 code for currency formats. */
  readonly currency?: string | undefined;
  /** BCP 47 locale for formatting and parsing. Default `'en-US'`; the host locale is never read. */
  readonly locale?: string | undefined;
  /** Fraction digits the committed value is rounded to. */
  readonly decimals?: number | undefined;
  /** Refuses typing more fraction digits than `decimals`. */
  readonly restrictDecimals?: boolean | undefined;
  /** `'blur'` (default) clamps to `min` / `max` on blur and Enter; `'none'` keeps the value and reports the range error. */
  readonly clampBehavior?: 'blur' | 'none' | undefined;
  /** Mouse wheel over the focused field steps the value. Default false. */
  readonly incrementOnWheel?: boolean | undefined;
  readonly clearable?: boolean | undefined;
  readonly startAdornment?: ReactNode;
  readonly endAdornment?: ReactNode;
  readonly localeText?: NumberFieldLocaleText | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
  readonly classNames?: { readonly group?: string; readonly input?: string; readonly label?: string; readonly description?: string; readonly error?: string; readonly stepper?: string } | undefined;
  /** The native `<input>`. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

const OWN = new Set(['fullWidth', 'variant', 'warning', 'startAddon', 'endAddon', 'stringMode', 'onStep', 'keyboard', 'formatValue', 'parseValue', 'stepperPlacement', 'incrementIcon', 'decrementIcon', 'onEnterPress', 'value', 'defaultValue', 'onValueChange', 'min', 'max', 'step', 'showStepper', 'formatOptions', 'format', 'currency', 'locale', 'decimals', 'restrictDecimals', 'clampBehavior', 'incrementOnWheel', 'clearable', 'startAdornment', 'endAdornment', 'localeText', 'className', 'style', 'classNames', 'ref', 'label', 'description', 'errorMessage', 'invalid', 'validation', 'validateOn', 'size', 'name', 'form', 'onBlur', 'onFocus', 'onKeyDown', 'onChange', 'onWheel']);

const formats = new Map<string, Intl.NumberFormat>();
function numberFormat(locale: string, options: Intl.NumberFormatOptions): Intl.NumberFormat {
  const key = `${locale}|${JSON.stringify(options)}`;
  let nf = formats.get(key);
  if (!nf) {
    if (formats.size > 64) formats.clear();
    nf = new Intl.NumberFormat(locale, options);
    formats.set(key, nf);
  }
  return nf;
}

const round = (n: number, digits: number | undefined): number => (digits === undefined ? n : Number(n.toFixed(Math.max(0, Math.min(20, digits)))));
// Float steps (0.1 + 0.2) stay exact to the step's own precision.
const precisionOf = (n: number): number => {
  const s = String(n);
  const e = s.indexOf('e-');
  if (e >= 0) return Number(s.slice(e + 2));
  const dot = s.indexOf('.');
  return dot < 0 ? 0 : s.length - dot - 1;
};

type Value = number | string;

/** Localized text as an exact decimal string; `NaN` and `null` as `parseNumber`. */
function parseDecimal(text: string, locale: string, options: Intl.NumberFormatOptions): Value | null {
  const n = parseNumber(text, { locale, formatOptions: options });
  if (n === null || Number.isNaN(n)) return n;
  const parts = numberFormat(locale, { useGrouping: true }).formatToParts(12345.6);
  const decimal = parts.find((p) => p.type === 'decimal')?.value ?? '.';
  const group = parts.find((p) => p.type === 'group')?.value;
  const digits = [...numberFormat(locale, { useGrouping: false, minimumIntegerDigits: 10 }).format(123456789)];
  let out = '';
  for (const ch of text) {
    const local = digits.indexOf(ch);
    if (/[0-9]/.test(ch)) out += ch;
    else if (local >= 0) out += String(local);
    else if (ch === decimal || (ch === '.' && group !== '.')) out += '.';
  }
  const exact = toDecimal(`${n < 0 || Object.is(n, -0) ? '-' : ''}${out}`);
  // A symbol with a point of its own (`Rs.`): the number is what the text says.
  if (exact === null) return toDecimal(n);
  const value = options.style === 'percent' ? shiftDecimal(exact, -2) : exact;
  return Math.abs(Number(value) - n) <= Math.abs(n) * 1e-9 ? value : toDecimal(n);
}

/**
 * Numeric input: a text input with
 * `role="spinbutton"`, formatted with `Intl.NumberFormat` (or a Data Grid
 * format preset) when blurred and shown raw while focused. A hidden input
 * with `name` submits the number. `ref` is the visible input.
 */
export function NumberField<S extends boolean = false>(ownProps: NumberFieldProps<S>): ReactNode {
  const props = useFormControl(ownProps, NULL_CONTROL, true);
  const { decimals, clampBehavior = 'blur', stringMode } = props;
  // Numbers, or plain decimal strings with `stringMode`.
  const read = (v: Value): Value => (stringMode ? (toDecimal(v) ?? Number.NaN) : Number(v));
  const min = props.min === undefined ? undefined : read(props.min);
  const max = props.max === undefined ? undefined : read(props.max);
  const step = read(props.step ?? 1);
  const compare = (a: Value, b: Value): number => (stringMode ? compareDecimals(String(a), String(b)) : Number(a) - Number(b));
  const roundTo = (v: Value, digits: number | undefined): Value => (digits === undefined ? v : typeof v === 'string' ? roundDecimal(v, Math.max(0, digits)) : round(v, digits));
  const locale = useLocale(props.locale) ?? 'en-US';
  // Own keys, then the `numberField` family, then the shared `validation` one (range and number messages).
  const m = useLocaleText('validation', useLocaleText('numberField', props.localeText));
  const initial = useRef<Value | null>(props.defaultValue ?? null);
  const [state, setValue] = useControllableState<Value | null, [NumberChangeDetails]>(props.value, initial.current, props.onValueChange as never, 'NumberField value');
  const value = stringMode && state !== null ? toDecimal(state) : state;
  const options: Intl.NumberFormatOptions = props.formatOptions ?? (props.currency && !props.format ? { style: 'currency', currency: props.currency } : {});
  const percent = options.style === 'percent' || /^p\d*$/i.test(props.format ?? '');
  const formatted = (n: Value | null): string => {
    if (n === null || Number.isNaN(n)) return '';
    if (props.formatValue) return props.formatValue(n as NumberFieldValue<S>, { editing: false });
    if (props.format) return formatValue(n, props.format, { locale, ...(props.currency ? { currency: props.currency } : {}), type: 'number' });
    const digits = decimals ?? (typeof n === 'string' && !percent && !props.currency ? Math.min(100, Math.max(3, options.minimumFractionDigits ?? 0, fractionDigits(n))) : undefined);
    // Intl formats a decimal string exactly.
    return numberFormat(locale, digits !== undefined && options.maximumFractionDigits === undefined ? { ...options, maximumFractionDigits: digits } : options).format(n as number);
  };
  // Raw editing text: locale decimal symbol, no grouping; percent shown as the percent number.
  const editText = (n: Value | null): string => {
    if (n === null) return '';
    if (props.formatValue) {
      const own = props.formatValue(n as NumberFieldValue<S>, { editing: true });
      if (props.parseValue) return own;
      // Text the built-in parser reads as another value (`5 pcs`, a rounded number) cannot be edited.
      const back = parse(own);
      if (back !== null && compare(back, n) === 0) return own;
    }
    const raw = !percent ? n : typeof n === 'string' ? shiftDecimal(n, 2) : round(n * 100, 12);
    return numberFormat(locale, { useGrouping: false, maximumFractionDigits: typeof raw === 'string' ? Math.min(100, Math.max(20, fractionDigits(raw))) : 20 }).format(raw as number);
  };
  const parse = (text: string): Value | null => {
    if (props.parseValue) {
      const v = props.parseValue(text);
      return v === null || v === '' ? null : read(v);
    }
    const formatOptions: Intl.NumberFormatOptions = percent ? { ...options, style: 'percent' } : options;
    return stringMode ? parseDecimal(text, locale, formatOptions) : parseNumber(text, { locale, formatOptions });
  };
  const [draft, setDraft] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const setRef = useMergedRef(props.ref, inputRef);
  const caret = useRef<number | null>(null);
  const [, restoreCaret] = useState(0);
  // A value set from outside while the field is focused replaces a draft the user has not edited.
  const [seen, setSeen] = useState(value);
  if (!Object.is(seen, value)) {
    setSeen(value);
    if (draft !== null && draft === editText(seen)) setDraft(editText(value));
  }
  const below = value !== null && min !== undefined && compare(value, min) < 0;
  const above = value !== null && max !== undefined && compare(value, max) > 0;
  const rangeError = below ? (m?.validationMin ?? MESSAGES.min).replace('{0}', formatted(min)) : above ? (m?.validationMax ?? MESSAGES.max).replace('{0}', formatted(max)) : null;
  const badText = draft !== null && draft.trim() !== '' && Number.isNaN(parse(draft) as number) ? (m?.validationNumber ?? MESSAGES.number) : null;
  const field = useField({ ...props, localeText: m, value, inputRef, extraError: badText ?? rangeError });

  const emit = (next: Value | null, source: NumberChangeDetails['source'], reason: NumberChangeDetails['reason']): void => setValue(next, { source, reason, formattedValue: formatted(next) });
  const clamp = (n: Value): Value => (max !== undefined && compare(n, max) > 0 ? max : min !== undefined && compare(n, min) < 0 ? min : n);
  const stepBy = (delta: number, source: NumberStepDetails['source']): void => {
    if (props.disabled || props.readOnly) return;
    const base = draft !== null ? (parse(draft) ?? 0) : (value ?? 0);
    const start = Number.isNaN(base) ? 0 : base;
    const next = clamp(stringMode ? addSteps(String(start), String(step), delta) : round(Number(start) + delta * Number(step), Math.max(precisionOf(Number(step)), precisionOf(Number(start)))));
    if (draft !== null) setDraft(editText(next));
    emit(next, source, delta > 0 ? 'increment' : 'decrement');
    props.onStep?.(next as NumberFieldValue<S>, { direction: delta > 0 ? 'up' : 'down', offset: Math.abs(delta) * Number(step), source });
  };

  /** Takes the typed text as the value: rounded, and clamped unless `clampBehavior` is `'none'`. */
  const commit = (): void => {
    const parsed = draft === null ? value : parse(draft);
    if (props.readOnly || parsed === null || Number.isNaN(parsed)) return;
    let next = roundTo(parsed, decimals);
    if (clampBehavior === 'blur') next = clamp(next);
    if (value === null || compare(next, value) !== 0) emit(next, 'keyboard', compare(next, parsed) !== 0 ? 'clamp' : 'input');
  };

  useFormReset(inputRef, () => {
    setDraft(null);
    if (props.value === undefined) emit(initial.current, 'api', 'reset');
  });

  useLayoutEffect(() => {
    const el = inputRef.current;
    if (el && caret.current !== null) el.setSelectionRange(caret.current, caret.current);
    caret.current = null;
  });

  // opt-in wheel stepping; the listener is non-passive so the page does not scroll.
  const latest = useRef(stepBy);
  useLayoutEffect(() => {
    latest.current = stepBy;
  });
  useEffect(() => {
    const el = inputRef.current;
    if (!el || !props.incrementOnWheel) return;
    const onWheel = (event: WheelEvent): void => {
      if (document.activeElement !== el || event.deltaY === 0) return;
      event.preventDefault();
      latest.current(event.deltaY < 0 ? 1 : -1, 'wheel');
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [props.incrementOnWheel]);

  const up = usePressRepeat<HTMLButtonElement>({ onPress: (s) => stepBy(1, s === 'keyboard' ? 'keyboard' : 'pointer'), disabled: props.disabled || props.readOnly || (max !== undefined && value !== null && compare(value, max) >= 0) });
  const down = usePressRepeat<HTMLButtonElement>({ onPress: (s) => stepBy(-1, s === 'keyboard' ? 'keyboard' : 'pointer'), disabled: props.disabled || props.readOnly || (min !== undefined && value !== null && compare(value, min) <= 0) });

  const native: Record<string, unknown> = {};
  for (const key of Object.keys(props)) if (!OWN.has(key)) native[key] = (props as unknown as Record<string, unknown>)[key];
  const text = draft ?? formatted(value);
  const canClear = props.clearable === true && value !== null && !props.disabled && !props.readOnly;
  const fraction = (t: string): number => {
    const sep = numberFormat(locale, {}).formatToParts(1.5).find((p) => p.type === 'decimal')?.value ?? '.';
    const i = Math.max(t.lastIndexOf(sep), sep === '.' ? -1 : t.lastIndexOf('.'));
    return i < 0 ? 0 : t.length - i - 1;
  };

  const sides = props.stepperPlacement === 'sides';
  const stepButton = (direction: 'up' | 'down'): ReactNode => {
    const icon = direction === 'up' ? props.incrementIcon : props.decrementIcon;
    return (
      <button
        type="button"
        tabIndex={-1}
        className="salmon-number-field-step"
        data-direction={direction}
        data-placement={sides ? 'sides' : undefined}
        data-icon={icon === undefined ? undefined : ''}
        aria-label={direction === 'up' ? (m?.increment ?? 'Increment') : (m?.decrement ?? 'Decrement')}
        disabled={props.disabled}
        {...(direction === 'up' ? up : down)}
      >
        {icon === undefined ? null : <span aria-hidden="true">{icon}</span>}
      </button>
    );
  };

  return (
    <FieldStateContext value={field}>
      <div className={cx('salmon-field salmon-number-field', props.className)} style={props.style} data-size={props.size ?? 'md'} data-full-width={fullWidthAttr(props.fullWidth)} data-stepper={sides && props.showStepper !== false ? 'sides' : undefined} {...field.rootProps} data-warning={props.warning ? '' : field.rootProps['data-warning']}>
        <FieldLabel field={field} className={props.classNames?.label}>{props.label}</FieldLabel>
        <InputGroup
          size={props.size}
          variant={props.variant}
          startAddon={props.startAddon}
          endAddon={props.endAddon}
          start={props.startAdornment}
          end={props.endAdornment}
          clear={canClear ? { label: m?.clear ?? 'Clear', onClear: () => (setDraft(draft === null ? null : ''), emit(null, 'pointer', 'clear')) } : null}
          className={props.classNames?.group}
        >
          <input
            {...native}
            {...field.inputProps}
            ref={setRef}
            type="text"
            // The unnamed visible input submits nothing; `form` ties its validity and reset to that form.
            form={props.form}
            inputMode={(native['inputMode'] as InputHTMLAttributes<HTMLInputElement>['inputMode']) ?? 'decimal'}
            role="spinbutton"
            autoComplete={(native['autoComplete'] as string | undefined) ?? 'off'}
            aria-valuenow={value === null ? undefined : Number(value)}
            aria-valuemin={min === undefined ? undefined : Number(min)}
            aria-valuemax={max === undefined ? undefined : Number(max)}
            aria-valuetext={value === null ? undefined : formatted(value)}
            aria-required={field.inputProps['aria-required'] || props.required || undefined}
            className={cx('salmon-input', props.classNames?.input)}
            value={text}
            onChange={(event) => {
              props.onChange?.(event);
              const next = event.currentTarget.value;
              // A value that already has more digits can still be edited, only not extended.
              if (props.restrictDecimals && decimals !== undefined && fraction(next) > Math.max(decimals, fraction(text))) {
                caret.current = Math.max(0, (event.currentTarget.selectionStart ?? 0) - Math.max(0, next.length - text.length));
                // Nothing else changed: render once so the caret is put back with the refused text.
                restoreCaret((n) => n + 1);
                return;
              }
              setDraft(next);
              const n = parse(next);
              if (n === null) emit(null, 'keyboard', 'input');
              else if (!Number.isNaN(n)) emit(n, 'keyboard', 'input');
            }}
            onFocus={(event: FocusEvent<HTMLInputElement>) => {
              props.onFocus?.(event);
              setDraft((d) => d ?? editText(value));
            }}
            onBlur={(event: FocusEvent<HTMLInputElement>) => {
              props.onBlur?.(event);
              setDraft(null);
              commit();
              field.onBlur();
            }}
            onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
              props.onKeyDown?.(event);
              if (event.defaultPrevented || clearOnEscape(event, canClear, () => (setDraft(''), emit(null, 'keyboard', 'clear')))) return;
              onEnter(event, () => {
                commit();
                // The text of the current value; the render that brings the committed one replaces it.
                setDraft(editText(value));
                props.onEnterPress?.(event);
              });
              if (props.keyboard === false) return;
              const k = event.key;
              const handled = k === 'ArrowUp' || k === 'ArrowDown' || k === 'PageUp' || k === 'PageDown' || (k === 'Home' && min !== undefined) || (k === 'End' && max !== undefined);
              if (!handled) return;
              event.preventDefault();
              if (k === 'Home' || k === 'End') {
                if (props.readOnly) return;
                const next = k === 'Home' ? (min as Value) : (max as Value);
                setDraft(editText(next));
                emit(next, 'keyboard', k === 'Home' ? 'decrement' : 'increment');
                return;
              }
              stepBy(k === 'ArrowUp' ? 1 : k === 'ArrowDown' ? -1 : k === 'PageUp' ? 10 : -10, 'keyboard');
            }}
          />
          {props.showStepper === false ? null : sides ? (
            <>
              {stepButton('down')}
              {stepButton('up')}
            </>
          ) : (
            <span className={cx('salmon-number-field-stepper', props.classNames?.stepper)}>
              {stepButton('up')}
              {stepButton('down')}
            </span>
          )}
        </InputGroup>
        {props.name ? <input type="hidden" name={props.name} form={props.form} value={value === null ? '' : String(value)} disabled={props.disabled} /> : null}
        <FieldHelp field={field} description={props.description} classNames={props.classNames} />
      </div>
    </FieldStateContext>
  );
}
