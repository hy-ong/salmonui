'use client';

// DateRangePicker: two
// `DateField`s with a separator in one group, a trigger, and a popup dialog
// with presets, a two-month `RangeCalendar`, the range summary and Apply /
// Cancel (`confirm`, default true).

import { useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type ClipboardEvent, type FocusEvent, type KeyboardEvent, type ReactElement, type ReactNode, type Ref } from 'react';
import { compare, fieldFormat, getRangeDays, intlSpaces, parseFieldText, resolveCalendar, type DateInput, type DateRange, type PlainDate } from '@salmonui/core/internal/dates/index';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { DateField, type DateFieldProps } from '../date-field/DateField.js';
import type { FieldChangeDetails } from '../date-field/types.js';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { NULL_CONTROL, useFormControl } from '@salmonui/core/internal/field/form-control';
import { isoOf, valueOf, type PickerCalendarProps } from '../internal/picker-values.js';
import {
  cx,
  defined,
  fieldReason,
  domRest,
  focusFirst,
  formatText,
  FormValue,
  PickerLabel,
  PickerWarning,
  PICKER_CALLBACKS,
  useLazyModule,
  sourceOf,
  usePickerField,
  usePickerOpen,
  useTimeZone,
  type ChangeSource,
  type FocusOpenFlags,
  type PickerFieldProps,
  type PickerHandle,
  type PickerMessage,
} from '../internal/picker.js';

/** UI strings of `DateRangePicker` (`localeText`). */
export interface DateRangePickerLocaleText {
  readonly chooseRange: PickerMessage;
  readonly startDate: PickerMessage;
  readonly endDate: PickerMessage;
  readonly presets: PickerMessage;
  readonly apply: PickerMessage;
  readonly cancel: PickerMessage;
  readonly clear: PickerMessage;
  /** Range summary: `{count}` days (plural forms). */
  readonly selectedDays: PickerMessage;
  readonly noRange: PickerMessage;
  readonly rangeUnderflow: PickerMessage;
  readonly rangeOverflow: PickerMessage;
  /** `{min}` days. */
  readonly tooShort: PickerMessage;
  /** `{max}` days. */
  readonly tooLong: PickerMessage;
  readonly reversed: PickerMessage;
  readonly unavailable: PickerMessage;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly dateRangePicker?: Partial<DateRangePickerLocaleText> | undefined;
  }
}

export const DATE_RANGE_PICKER_DEFAULT_LOCALE_TEXT: DateRangePickerLocaleText = Object.freeze({
  chooseRange: 'Choose date range',
  startDate: 'Start date',
  endDate: 'End date',
  presets: 'Presets',
  apply: 'Apply',
  cancel: 'Cancel',
  clear: 'Clear',
  selectedDays: { one: '{count} day', other: '{count} days' },
  noRange: 'No range selected',
  rangeUnderflow: 'Choose {min} or later.',
  rangeOverflow: 'Choose {max} or earlier.',
  tooShort: 'Choose at least {min} days.',
  tooLong: 'Choose at most {max} days.',
  reversed: 'The end date is before the start date.',
  unavailable: 'The range includes an unavailable date.',
});

/** A preset range. Function values are evaluated when the popup opens. */
export interface DateRangePreset {
  readonly label: ReactNode;
  readonly value: DateRange<DateInput> | (() => DateRange<DateInput>);
}

export interface DateRangePickerValueChangeDetails {
  readonly source: ChangeSource;
  readonly reason: 'input' | 'calendar' | 'preset' | 'apply' | 'clear' | 'reset' | 'strict';
  /** The ISO 8601 interval `start/end` (`''` when empty; an empty end is `''`, as in `2026-01-01/`). */
  readonly iso: string;
}

/** `allowEmpty`: whether the start and the end may stay empty. */
export type DateRangeAllowEmpty = readonly [start: boolean, end: boolean];
type RangeEnd<Allowed extends boolean, T> = Allowed extends false ? T : T | null;
/**
 * The value of a `DateRangePicker`: a `DateRange` whose ends allowed empty by
 * `allowEmpty` may be `null` (never both: an empty range is `null`).
 */
export type DateRangeValue<E extends DateRangeAllowEmpty = readonly [false, false], T = PlainDate> = E extends readonly [false, false] ? DateRange<T> : { readonly start: RangeEnd<E[0], T>; readonly end: RangeEnd<E[1], T> };
/** A range with either end possibly empty (the widest `DateRangeValue`). */
type OpenRange = DateRange<PlainDate | null>;
const NO_EMPTY: DateRangeAllowEmpty = [false, false];

export interface DateRangePickerProps<E extends DateRangeAllowEmpty = readonly [false, false]> extends PickerFieldProps, Omit<PickerCalendarProps, 'focusedValue' | 'defaultFocusedValue'> {
  readonly value?: DateRangeValue<E, DateInput> | null | undefined;
  readonly defaultValue?: DateRangeValue<E, DateInput> | null | undefined;
  readonly onValueChange?: ((value: DateRangeValue<E> | null, details: DateRangePickerValueChangeDetails) => void) | undefined;
  /**
   * Open-ended ranges: `[start, end]`, whether that end may stay empty
   * (default `[false, false]`). The value then carries `null` for it, and
   * `required` asks only for the other ends.
   */
  readonly allowEmpty?: E | undefined;
  /** Both ends chosen in the popup, before Apply. */
  readonly onRangeSelect?: ((range: DateRange) => void) | undefined;
  readonly granularity?: 'day' | 'month' | 'year' | undefined;
  readonly min?: DateInput | null | undefined;
  readonly max?: DateInput | null | undefined;
  /** Shortest and longest allowed span in days, inclusive. */
  readonly minDays?: number | undefined;
  readonly maxDays?: number | undefined;
  /** Whether a range may span `isDateDisabled` days. Default `'block'`. */
  readonly rangeOverDisabled?: 'block' | 'allow' | undefined;
  readonly presets?: readonly DateRangePreset[] | undefined;
  /** Between the two fields; also splits pasted text. Default an en dash. */
  readonly separator?: ReactNode | undefined;
  /** Apply / Cancel in the popup (default `true`); `false` commits on the second selection. */
  readonly confirm?: boolean | undefined;
  /** Months shown side by side (default 2; one under a narrow container). */
  readonly visibleMonths?: number | undefined;
  /** Form names of the two ends; `name` posts one ISO interval instead. */
  readonly startName?: string | undefined;
  readonly endName?: string | undefined;
  readonly format?: Intl.DateTimeFormatOptions | string | undefined;
  readonly localeText?: Partial<DateRangePickerLocaleText> | undefined;
  readonly ref?: Ref<PickerHandle> | undefined;
}


type PopupModule = typeof import('./popup.js');
/** The popup (calendar, time list, overlay) is a lazy chunk, preloaded when idle after mount. */
const loadPopup = (): Promise<PopupModule> => import('./popup.js');

export type Granularity = 'day' | 'month' | 'year';

function dateOf(input: unknown, granularity: Granularity, zone: string | null): PlainDate | null {
  return valueOf(input, granularity, zone) as PlainDate | null;
}

export function rangeOf(input: DateRange<DateInput | null> | null | undefined, granularity: Granularity, zone: string | null): DateRange | null;
export function rangeOf(input: DateRange<DateInput | null> | null | undefined, granularity: Granularity, zone: string | null, allowEmpty: DateRangeAllowEmpty): OpenRange | null;
export function rangeOf(input: DateRange<DateInput | null> | null | undefined, granularity: Granularity, zone: string | null, allowEmpty = NO_EMPTY): OpenRange | null {
  if (!input) return null;
  const start = dateOf(input.start, granularity, zone);
  const end = dateOf(input.end, granularity, zone);
  return isRange(start, end, allowEmpty) ? { start, end } : null;
}

/** Both ends in order, or one end with the other allowed empty. */
const isRange = (start: PlainDate | null, end: PlainDate | null, allowEmpty: DateRangeAllowEmpty): boolean => (start && end ? compare(start, end) <= 0 : (start !== null || end !== null) && (start !== null || allowEmpty[0]) && (end !== null || allowEmpty[1]));
const sameEnd = (a: PlainDate | null, b: PlainDate | null): boolean => (a && b ? compare(a, b) === 0 : a === b);
export const sameRange = (a: OpenRange | null, b: OpenRange | null): boolean => a === b || (a !== null && b !== null && sameEnd(a.start, b.start) && sameEnd(a.end, b.end));
/** The range when both ends are set. */
export const fullRange = (r: OpenRange | null): DateRange | null => (r?.start && r.end ? (r as DateRange) : null);
// Dates contain '-' and '/': a separator surrounded by space first, then a dash or '~', then '/'.
const SPLITS: readonly RegExp[] = [/\s+(?:–|—|-|~|\/|to|bis|à|a)\s+/i, /\s*[–—~]\s*/, /\s*\/\s*/];

/** Splits pasted range text on the first separator that leaves exactly two parts. */
export function splitRangeText(text: string, separator?: string): [string, string] | null {
  const t = text.trim();
  const own = separator?.trim();
  for (const by of own ? [separator as string, own, ...SPLITS] : SPLITS) {
    const parts = t.split(by);
    if (parts.length === 2) return [(parts[0] as string).trim(), (parts[1] as string).trim()];
  }
  return null;
}

/**
 * With `allowEmpty`, the value type follows it (`DateRangeValue`). The last
 * signature, without it, is the one `ComponentProps` and `lazy` see.
 */
export function DateRangePicker<const E extends DateRangeAllowEmpty>(props: DateRangePickerProps<E> & { readonly allowEmpty: E }): ReactElement;
export function DateRangePicker(props: DateRangePickerProps): ReactElement;
// The widest value type inside: an end allowed empty may be `null`.
export function DateRangePicker(ownProps: DateRangePickerProps<DateRangeAllowEmpty>): ReactElement {
  const props = useFormControl(ownProps, NULL_CONTROL);
  const allowEmpty = props.allowEmpty ?? NO_EMPTY;
  const locale = useLocale(props.locale) ?? 'en-US';
  const granularity = props.granularity ?? 'day';
  const zone = useTimeZone(props.timeZone);
  const text = { ...DATE_RANGE_PICKER_DEFAULT_LOCALE_TEXT, ...useLocaleText('dateRangePicker', props.localeText) };
  const rootRef = useRef<HTMLDivElement | null>(null);
  const controlRef = useRef<HTMLDivElement | null>(null);
  const startRef = useRef<HTMLDivElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const focusOpen = useRef<FocusOpenFlags>({ returning: false, opened: false });
  // Form resets remount the field: a partly typed entry has no value the reset could change.
  const [resets, setResets] = useState(0);
  // `allowEmpty` with `confirm={false}`: an open-ended range one click chose, committed on close.
  const pending = useRef<OpenRange | null>(null);
  // The range that incomplete or reversed typing replaced, for `strict`.
  const dropped = useRef<OpenRange | null>(null);
  const [openedFrom, setOpenedFrom] = useState<'start' | 'end'>('start');
  const baseId = useId();
  const labelId = `${baseId}label`;
  const descriptionId = `${baseId}description`;
  const errorId = `${baseId}error`;
  const warningId = `${baseId}warning`;
  const dialogId = `${baseId}dialog`;

  // `defaultValue` is read once; an instant resolves when the zone does (after hydration without `timeZone`).
  const [defaultInput] = useState(() => props.defaultValue);
  const initial = rangeOf(defaultInput, granularity, zone, allowEmpty);
  const controlled = props.value !== undefined;
  // Uncontrolled and untouched (`undefined`): the resolved default.
  const [touched, setStored] = useControllableState<OpenRange | null | undefined, [DateRangePickerValueChangeDetails]>(controlled ? rangeOf(props.value, granularity, zone, allowEmpty) : undefined, undefined, (next, details) => props.onValueChange?.(next ?? null, details), 'value');
  const value = touched === undefined ? initial : touched;
  // Typed ends while the range is incomplete or reversed.
  const [partial, setPartial] = useState<{ start: PlainDate | null; end: PlainDate | null } | null>(null);
  const shownStart = partial ? partial.start : (value?.start ?? null);
  const shownEnd = partial ? partial.end : (value?.end ?? null);
  const min = dateOf(props.min, granularity, zone);
  const max = dateOf(props.max, granularity, zone);

  const labelFormat = useMemo(() => new Intl.DateTimeFormat(locale, { timeZone: 'UTC', calendar: resolveCalendar(locale, props.calendar), ...(granularity === 'year' ? { year: 'numeric' } : granularity === 'month' ? { year: 'numeric', month: 'short' } : { dateStyle: 'medium' }) }), [locale, props.calendar, granularity]);
  const label = (d: PlainDate): string => labelFormat.format(Date.UTC(d.year, d.month - 1, d.day));
  const rangeLabel = (r: DateRange): string => {
    const f = labelFormat as Intl.DateTimeFormat & { formatRange?: (a: number, b: number) => string };
    const a = Date.UTC(r.start.year, r.start.month - 1, r.start.day);
    const b = Date.UTC(r.end.year, r.end.month - 1, r.end.day);
    return typeof f.formatRange === 'function' ? intlSpaces(f.formatRange(a, b)) : `${label(r.start)} – ${label(r.end)}`;
  };

  const validityOf = (r: OpenRange | null): string => {
    if (!r) return partial && shownStart && shownEnd && compare(shownStart, shownEnd) > 0 ? formatText(text.reversed, {}, locale) : '';
    // An open-ended range has one end: it is both the lowest and the highest date.
    const low = (r.start ?? r.end) as PlainDate;
    const high = (r.end ?? r.start) as PlainDate;
    if (min && compare(low, min) < 0) return formatText(text.rangeUnderflow, { min: label(min) }, locale);
    if (max && compare(high, max) > 0) return formatText(text.rangeOverflow, { max: label(max) }, locale);
    const full = fullRange(r);
    const days = full ? getRangeDays(full) : 0;
    if (full && granularity === 'day' && props.minDays !== undefined && days < props.minDays) return formatText(text.tooShort, { min: props.minDays, count: props.minDays }, locale);
    if (full && granularity === 'day' && props.maxDays !== undefined && days > props.maxDays) return formatText(text.tooLong, { max: props.maxDays, count: props.maxDays }, locale);
    if (props.isDateDisabled && ((r.start && props.isDateDisabled(r.start)) || (r.end && props.isDateDisabled(r.end)))) return formatText(text.unavailable, {}, locale);
    return '';
  };
  const validity = validityOf(value);
  const span = granularity === 'day' ? getRangeDays(fullRange(value)) : 0;
  const spanInvalid = validity !== '' && (value === null || (span > 0 && ((props.minDays !== undefined && span < props.minDays) || (props.maxDays !== undefined && span > props.maxDays))));
  const invalid = Boolean(props.invalid) || validity !== '';

  const { open, mode, setOpen } = usePickerOpen(props, rootRef);
  const lazy = useLazyModule(loadPopup, open);
  const isoOfEnd = (d: PlainDate | null): string => (d ? isoOf(d, granularity) : '');
  const isoOfRange = (r: OpenRange | null): string => (r ? `${isoOfEnd(r.start)}/${isoOfEnd(r.end)}` : '');
  const valueIso = isoOfRange(value);
  // A new range from outside replaces the typed ends.
  const [seenIso, setSeenIso] = useState(valueIso);
  if (seenIso !== valueIso) {
    setSeenIso(valueIso);
    if (value && partial) setPartial(null);
  }
  const field = usePickerField(props, valueIso, invalid, rootRef);
  const commit = (next: OpenRange | null, source: ChangeSource, reason: DateRangePickerValueChangeDetails['reason']): void => {
    dropped.current = null;
    setPartial(null);
    if (sameRange(next, value)) return;
    setStored(next, { source, reason, iso: isoOfRange(next) });
  };
  /** Shows ends that make no range; the value is empty meanwhile. */
  const showPartial = (start: PlainDate | null, end: PlainDate | null): void => {
    setPartial({ start, end });
    if (!value) return;
    dropped.current = value;
    setStored(null, { source: 'keyboard', reason: 'input', iso: '' });
  };
  const onEnd = (which: 'start' | 'end', d: PlainDate | null, details?: FieldChangeDetails): void => {
    const start = which === 'start' ? d : shownStart;
    const end = which === 'end' ? d : shownEnd;
    if (isRange(start, end, allowEmpty)) commit({ start, end }, details?.source ?? 'keyboard', details ? fieldReason(details) : 'input');
    else showPartial(start, end);
  };

  const show = (source: ChangeSource, reason: 'trigger' | 'keyboard' | 'focus' | 'field' | 'api'): void => {
    const el = rootRef.current?.ownerDocument.activeElement as HTMLElement | null;
    returnFocus.current = el && controlRef.current?.contains(el) ? el : null;
    pending.current = null;
    setOpenedFrom(el && endRef.current?.contains(el) ? 'end' : 'start');
    setOpen(true, { source, reason });
  };
  const hide = (source: ChangeSource, reason: 'escape' | 'outside' | 'tab' | 'select' | 'apply' | 'cancel' | 'api' | 'trigger', refocus: boolean): void => {
    focusOpen.current.opened = false;
    setOpen(false, { source, reason });
    const half = pending.current;
    pending.current = null;
    if (half && reason !== 'select' && reason !== 'apply' && reason !== 'cancel') commit(half, source, 'calendar');
    if (refocus) {
      const target = returnFocus.current;
      if (target?.isConnected) target.focus();
      else triggerRef.current?.focus();
    }
  };
  const handle: PickerHandle = {
    get element() {
      return rootRef.current;
    },
    focus: (options) => focusFirst(startRef.current, options),
    blur: () => {
      const el = rootRef.current?.ownerDocument.activeElement as HTMLElement | null;
      if (el && rootRef.current?.contains(el)) el.blur();
    },
    open: () => show('api', 'api'),
    close: () => hide('api', 'api', false),
  };
  useImperativeHandle(props.ref, () => handle);

  const editable = props.editable !== false;
  // `editable={false}`: a click on the field toggles the popup, unless the focus of the same press just opened it.
  const onFieldClick = (): void => {
    if (focusOpen.current.opened) focusOpen.current.opened = false;
    else if (open) hide('pointer', 'trigger', false);
    else show('pointer', 'field');
  };
  const onControlKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    if (e.altKey && e.key === 'ArrowDown') {
      e.preventDefault();
      e.stopPropagation();
      if (!open) show('keyboard', 'keyboard');
    } else if (open && (e.key === 'Escape' || (e.altKey && e.key === 'ArrowUp'))) {
      e.preventDefault();
      e.stopPropagation();
      hide('keyboard', 'escape', true);
    }
  };
  const onRootFocus = (e: FocusEvent<HTMLDivElement>): void => {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    props.onFocus?.(e);
    // Not on the trigger: its click follows the focus and would close the popup again.
    if (props.openOnFocus && !open && !focusOpen.current.returning && !(e.target as Element).classList.contains('salmon-picker__trigger')) {
      show('keyboard', 'focus');
      focusOpen.current.opened = true;
    }
  };
  const onRootBlur = (e: FocusEvent<HTMLDivElement>): void => {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    // each field clamps itself with `strict`; an incomplete or reversed range reverts.
    // Typing it emptied the value, so the range before it comes back; two emptied fields stay empty.
    if (props.strict && partial) commit(partial.start || partial.end ? (value ?? dropped.current) : value, 'keyboard', 'strict');
    props.onBlur?.(e);
    field.blur();
  };
  // a pasted range fills both ends; anything else is the field's own paste.
  const onPasteCapture = (e: ClipboardEvent<HTMLDivElement>): void => {
    if (props.readOnly || props.disabled || !editable) return;
    const sep = typeof props.separator === 'string' ? props.separator : undefined;
    const parts = splitRangeText(e.clipboardData.getData('text'), sep);
    if (!parts) return;
    const spec = fieldFormat(locale, granularity, { format: props.format });
    const [a, b] = parts.map((p) => {
      const iso = dateOf(p, granularity, zone);
      const v = iso ? null : parseFieldText(p, { locale, field: spec });
      return v ? dateOf({ year: v.year as number, month: v.month ?? 1, day: v.day ?? 1 }, granularity, zone) : iso;
    });
    if (!a || !b) return;
    e.preventDefault();
    e.stopPropagation();
    if (compare(a, b) <= 0) commit({ start: a, end: b }, 'keyboard', 'input');
    else showPartial(a, b);
  };

  const empty = shownStart === null && shownEnd === null;
  const describedBy = cx(props['aria-describedby'], props.description ? descriptionId : null, field.message != null ? errorId : null, field.warnings != null ? warningId : null) || undefined;
  const fieldProps = (which: 'start' | 'end') =>
    defined({
      ref: which === 'start' ? startRef : endRef,
      className: 'salmon-picker__field',
      'aria-label': formatText(which === 'start' ? text.startDate : text.endDate, {}, locale),
      value: which === 'start' ? shownStart : shownEnd,
      onValueChange: (d: PlainDate | null, details: FieldChangeDetails) => onEnd(which, d ? dateOf(d, granularity, null) : null, details),
      granularity,
      locale,
      format: props.format,
      hourCycle: props.hourCycle,
      min: min ?? undefined,
      max: max ?? undefined,
      isDateDisabled: props.isDateDisabled,
      strict: props.strict,
      autoFocus: which === 'start' && props.autoFocus && resets === 0,
      disabled: props.disabled,
      readOnly: props.readOnly || !editable,
      // Each field checks its own date; the order and the length of the range concern both.
      invalid: props.invalid || field.failed || spanInvalid,
      // An end allowed empty is not required, unless both are (then one of them is).
      required: field.required && (!allowEmpty[which === 'start' ? 0 : 1] || allowEmpty[which === 'start' ? 1 : 0]),
      'aria-describedby': describedBy,
      onClick: !editable && !props.disabled && !props.readOnly ? onFieldClick : undefined,
    }) as unknown as DateFieldProps;
  const onInvalid = (first: boolean, end: HTMLElement | null): void => {
    props.onInvalid?.();
    if (first) focusFirst(end);
  };
  const onReset = (): void => {
    if (controlled) return;
    commit(initial, 'api', 'reset');
    setResets((n) => n + 1);
  };
  const formProps = { form: props.form, required: props.required, disabled: props.disabled, validity, onInvalid: (first: boolean) => onInvalid(first, startRef.current), onReset } as const;
  return (
    <div
      ref={rootRef}
      className={cx('salmon-date-range-picker', 'salmon-picker', props.className)}
      style={props.style}
      dir={props.dir}
      data-size={props.size ?? 'md'}
      data-full-width={props.fullWidth ? '' : undefined}
      data-open={open ? '' : undefined}
      data-disabled={props.disabled ? '' : undefined}
      data-readonly={props.readOnly ? '' : undefined}
      data-invalid={field.bad ? '' : undefined}
      data-empty={empty ? '' : undefined}
      {...field.attrs}
      onPointerDownCapture={() => {
        focusOpen.current.opened = false;
      }}
      onFocus={onRootFocus}
      onBlur={onRootBlur}
    >
      <PickerLabel id={labelId} tooltip={field.tooltip} onClick={() => focusFirst(startRef.current)}>
        {props.label}
      </PickerLabel>
      <div
        {...domRest(props, PICKER_CALLBACKS)}
        ref={controlRef}
        id={props.id}
        role="group"
        className="salmon-picker__control"
        aria-label={props['aria-label']}
        aria-labelledby={props['aria-labelledby'] ?? (props.label ? labelId : undefined)}
        onKeyDownCapture={onControlKeyDown}
        onPasteCapture={onPasteCapture}
      >
        <DateField key={`start${resets}`} {...fieldProps('start')} />
        <span className="salmon-date-range-picker__separator" aria-hidden="true">
          {props.separator ?? '–'}
        </span>
        <DateField key={`end${resets}`} {...fieldProps('end')} />
        {props.placeholder && empty ? (
          <span className="salmon-picker__placeholder" aria-hidden="true">
            {props.placeholder}
          </span>
        ) : null}
        {props.clearable && !empty && !props.disabled && !props.readOnly ? (
          <button
            type="button"
            className="salmon-picker__clear"
            aria-label={formatText(text.clear, {}, locale)}
            tabIndex={-1}
            onClick={(e) => {
              commit(null, sourceOf(e), 'clear');
              props.onClear?.();
              focusFirst(startRef.current);
            }}
          />
        ) : null}
        <button
          ref={triggerRef}
          type="button"
          className="salmon-picker__trigger"
          data-icon="calendar"
          aria-label={formatText(text.chooseRange, {}, locale)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? dialogId : undefined}
          disabled={props.disabled}
          aria-disabled={props.readOnly || undefined}
          onClick={(e) => {
            if (props.readOnly) return;
            if (open) hide(sourceOf(e), 'trigger', true);
            else show(sourceOf(e), 'trigger');
          }}
        />
      </div>
      {props.description ? (
        <div id={descriptionId} className="salmon-picker__description">
          {props.description}
        </div>
      ) : null}
      {field.message != null ? (
        <div id={errorId} className="salmon-picker__error">
          {field.message}
        </div>
      ) : null}
      <PickerWarning id={warningId}>{field.warnings}</PickerWarning>
      {props.startName !== undefined || props.endName !== undefined ? (
        <>
          {/* `required` asks for an end allowed empty only while the whole range is empty. */}
          <FormValue {...formProps} required={props.required && (!allowEmpty[0] || value === null)} name={props.startName} value={isoOfEnd(value?.start ?? null)} />
          <FormValue {...formProps} required={props.required && (!allowEmpty[1] || value === null)} name={props.endName} value={isoOfEnd(value?.end ?? null)} validity="" onInvalid={(first) => onInvalid(first, endRef.current)} onReset={undefined} />
        </>
      ) : props.name !== undefined || props.required ? (
        <FormValue {...formProps} name={props.name} value={isoOfRange(value)} />
      ) : null}
      {open && mode && lazy ? (
        <lazy.DateRangePickerPopup
          shell={{ id: dialogId, mode, role: 'dialog', anchorRef: controlRef, insideRef: rootRef, focusOpen, className: 'salmon-picker__popup salmon-date-range-picker__popup', 'aria-label': formatText(text.chooseRange, {}, locale), onDismiss: (reason) => hide(reason === 'outside' ? 'pointer' : 'keyboard', reason, reason === 'escape') }}
          {...props}
          locale={locale}
          mode={mode}
          granularity={granularity}
          value={value}
          min={min}
          max={max}
          zone={zone}
          text={text}
          rangeLabel={rangeLabel}
          side={openedFrom}
          onPending={(range) => {
            pending.current = range;
          }}
          openLabel={(r) => (r.start ? `${label(r.start)} –` : r.end ? `– ${label(r.end)}` : '')}
          onCommit={(range, source, reason) => {
            commit(range, source, reason);
            hide(source, reason === 'apply' ? 'apply' : 'select', true);
          }}
          onCancel={(source) => hide(source, 'cancel', true)}
        />
      ) : null}
    </div>
  );
}

