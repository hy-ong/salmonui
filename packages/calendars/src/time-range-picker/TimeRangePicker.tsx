'use client';

// TimeRangePicker: two segmented `TimeField`s with a separator in one group,
// a trigger, and a popup dialog with presets, the hour / minute columns of both
// ends and Now / Cancel / Apply (`confirm`, default true).

import { useId, useImperativeHandle, useMemo, useRef, useState, type ClipboardEvent, type FocusEvent, type KeyboardEvent, type ReactElement, type ReactNode, type Ref } from 'react';
import { fieldFormat, isInstant, parseFieldText, plainTime, toPlainTime, wallOf, type DateFormat, type PlainTime, type TimeInput } from '@salmonui/core/internal/dates/index';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { NULL_CONTROL, useFormControl } from '@salmonui/core/internal/field/form-control';
import { TimeField, type TimeFieldProps } from '../date-field/TimeField.js';
import type { FieldChangeDetails } from '../date-field/types.js';
import {
  adornment,
  appearance,
  cx,
  defined,
  domRest,
  fieldReason,
  focusFirst,
  formatText,
  FormValue,
  inPicker,
  panelProps,
  PickerLabel,
  PickerWarning,
  PICKER_CALLBACKS,
  sourceOf,
  useLazyModule,
  usePreview,
  usePickerField,
  usePickerOpen,
  useTimeZone,
  type ChangeSource,
  type FocusOpenFlags,
  type PickerFieldProps,
  type PickerHandle,
  type PickerMessage,
} from '../internal/picker.js';
import { splitRangeText } from '../internal/range-text.js';
import { compareTimes } from '../internal/time-list.js';
import type { TimeColumnsOptions } from '../internal/time-columns.js';

type PopupModule = typeof import('./popup.js');
/** The popup (time columns, overlay) is a lazy chunk, preloaded when idle after mount. */
const loadPopup = (): Promise<PopupModule> => import('./popup.js');

/** UI strings of `TimeRangePicker` (`localeText`). */
export interface TimeRangePickerLocaleText {
  readonly chooseRange: PickerMessage;
  readonly startTime: PickerMessage;
  readonly endTime: PickerMessage;
  readonly apply: PickerMessage;
  readonly cancel: PickerMessage;
  readonly clear: PickerMessage;
  readonly now: PickerMessage;
  /** Accessible name of the preset list. */
  readonly presets: PickerMessage;
  /** Validity message for a time before `min`, or an end before the start (`{min}`). */
  readonly rangeUnderflow: PickerMessage;
  /** Validity message for a time after `max`, or a start after a disabled end (`{max}`). */
  readonly rangeOverflow: PickerMessage;
  readonly unavailable: PickerMessage;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly timeRangePicker?: Partial<TimeRangePickerLocaleText> | undefined;
  }
}

export const TIME_RANGE_PICKER_DEFAULT_LOCALE_TEXT: TimeRangePickerLocaleText = Object.freeze({
  chooseRange: 'Choose time',
  startTime: 'Start time',
  endTime: 'End time',
  apply: 'Apply',
  cancel: 'Cancel',
  clear: 'Clear',
  now: 'Now',
  presets: 'Presets',
  rangeUnderflow: 'Choose {min} or later.',
  rangeOverflow: 'Choose {max} or earlier.',
  unavailable: 'This time is not available.',
});

export interface TimeRangeValue<T = PlainTime> {
  readonly start: T;
  readonly end: T;
}

/** `allowEmpty`: whether the start and the end may stay empty. */
export type TimeRangeAllowEmpty = readonly [start: boolean, end: boolean];
type RangeEnd<Allowed extends boolean, T> = Allowed extends false ? T : T | null;
/**
 * The value of a `TimeRangePicker`: a `TimeRangeValue` whose ends allowed
 * empty by `allowEmpty` may be `null` (never both: an empty range is `null`).
 */
export type TimeRangePickerValue<E extends TimeRangeAllowEmpty = readonly [false, false], T = PlainTime> = E extends readonly [false, false] ? TimeRangeValue<T> : { readonly start: RangeEnd<E[0], T>; readonly end: RangeEnd<E[1], T> };
const NO_EMPTY: TimeRangeAllowEmpty = [false, false];

/** A preset range. Function values are evaluated when the popup opens. */
export interface TimeRangePreset {
  readonly label: ReactNode;
  readonly value: TimeRangeValue<TimeInput> | (() => TimeRangeValue<TimeInput>);
}

/** Second argument of `onValueChange`. */
export interface TimeRangePickerValueChangeDetails {
  readonly source: ChangeSource;
  readonly reason: 'input' | 'option' | 'preset' | 'now' | 'apply' | 'clear' | 'reset' | 'strict';
  /** The form value: `HH:mm/HH:mm`, with seconds at that granularity (`''` when empty; an empty end is `''`, as in `09:00/`). */
  readonly iso: string;
}

export interface TimeRangePickerProps<E extends TimeRangeAllowEmpty = readonly [false, false]> extends Omit<PickerFieldProps, 'disabled' | 'id' | 'placeholder'>, TimeColumnsOptions {
  readonly value?: TimeRangePickerValue<E, TimeInput> | null | undefined;
  readonly defaultValue?: TimeRangePickerValue<E, TimeInput> | null | undefined;
  readonly onValueChange?: ((value: TimeRangePickerValue<E> | null, details: TimeRangePickerValueChangeDetails) => void) | undefined;
  /**
   * Open-ended ranges: `[start, end]`, whether that end may stay empty
   * (default `[false, false]`). The value then carries `null` for it, and
   * `required` asks only for the other ends.
   */
  readonly allowEmpty?: E | undefined;
  /** Ranges to choose with one click, next to the columns. */
  readonly presets?: readonly TimeRangePreset[] | undefined;
  /** A button that sets the end last worked on to the current time. Default `false`. */
  readonly showNowButton?: boolean | undefined;
  /** Where the columns start and what Up / Down seed the empty segments with, without a value: one time, or `[start, end]`. */
  readonly placeholderValue?: TimeInput | readonly [start: TimeInput, end: TimeInput] | null | undefined;
  /** Both ends, or `[start, end]`. */
  readonly disabled?: boolean | readonly [boolean, boolean] | undefined;
  /** A string names the field group, `{ start, end }` the two fields. */
  readonly id?: string | { readonly start?: string | undefined; readonly end?: string | undefined } | undefined;
  /** One watermark for the empty range, or one per field. */
  readonly placeholder?: string | readonly [string, string] | undefined;
  readonly min?: TimeInput | null | undefined;
  readonly max?: TimeInput | null | undefined;
  readonly isTimeDisabled?: ((time: PlainTime, end: 'start' | 'end') => boolean) | undefined;
  /** Deepest segment (default `'minute'`). */
  readonly granularity?: 'hour' | 'minute' | 'second' | undefined;
  readonly format?: DateFormat | undefined;
  /** Between the two fields; also splits pasted text. Default an en dash. */
  readonly separator?: ReactNode | undefined;
  /** Default `true`: reversed ends are swapped on Apply and on blur. `false` keeps an end before its start (overnight). */
  readonly order?: boolean | undefined;
  /** Apply / Cancel in the popup (default `true`); `false` commits once both ends are chosen. */
  readonly confirm?: boolean | undefined;
  /** Form names of the two ends; `name` posts `start/end` instead. */
  readonly startName?: string | undefined;
  readonly endName?: string | undefined;
  readonly localeText?: Partial<TimeRangePickerLocaleText> | undefined;
  readonly ref?: Ref<PickerHandle> | undefined;
}

type Ends = { readonly start: PlainTime | null; readonly end: PlainTime | null };
type Side = 'start' | 'end';
const NO_ENDS: Ends = Object.freeze({ start: null, end: null });

/** A time input in `zone`, down to `granularity` when given; an instant waits for the zone (server render: `null`). */
function timeOf(input: unknown, zone: string | null, granularity?: 'hour' | 'minute' | 'second'): PlainTime | null {
  if (input === null || input === undefined || (isInstant(input) && !zone)) return null;
  const t = toPlainTime(input, zone ?? undefined);
  return t && granularity ? plainTime(t.hour, granularity === 'hour' ? 0 : t.minute, granularity === 'second' ? t.second : 0) : t;
}

/** Both ends, or one with the other allowed empty. */
const isRange = (r: Ends, allowEmpty: TimeRangeAllowEmpty): boolean => (r.start !== null || r.end !== null) && (r.start !== null || allowEmpty[0]) && (r.end !== null || allowEmpty[1]);

function rangeOf(input: { readonly start: TimeInput | null; readonly end: TimeInput | null } | null | undefined, zone: string | null, granularity: 'hour' | 'minute' | 'second', allowEmpty = NO_EMPTY): Ends | null {
  if (!input) return null;
  const r = { start: timeOf(input.start, zone, granularity), end: timeOf(input.end, zone, granularity) };
  return isRange(r, allowEmpty) ? r : null;
}

const reversed = (r: Ends): boolean => r.start !== null && r.end !== null && compareTimes(r.start, r.end) > 0;

/**
 * With `allowEmpty`, the value type follows it (`TimeRangePickerValue`). The
 * last signature, without it, is the one `ComponentProps` and `lazy` see.
 */
export function TimeRangePicker<const E extends TimeRangeAllowEmpty>(props: TimeRangePickerProps<E> & { readonly allowEmpty: E }): ReactElement;
export function TimeRangePicker(props: TimeRangePickerProps): ReactElement;
// The widest value type inside: an end allowed empty may be `null`.
export function TimeRangePicker(ownProps: TimeRangePickerProps<TimeRangeAllowEmpty>): ReactElement {
  const props = useFormControl(ownProps, NULL_CONTROL, true);
  const allowEmpty = props.allowEmpty ?? NO_EMPTY;
  const locale = useLocale(props.locale) ?? 'en-US';
  const granularity = props.granularity ?? 'minute';
  const zone = useTimeZone(props.timeZone);
  const text = { ...TIME_RANGE_PICKER_DEFAULT_LOCALE_TEXT, ...useLocaleText('timeRangePicker', props.localeText) };
  const [startOff, endOff] = typeof props.disabled === 'object' ? props.disabled : [Boolean(props.disabled), Boolean(props.disabled)];
  const allOff = startOff && endOff;
  const ordered = props.order !== false;
  const swappable = ordered && !startOff && !endOff;
  const confirm = props.confirm !== false;
  // The props the shared picker parts read, with one `disabled` for the whole control.
  const shared: PickerFieldProps = { ...(props as Omit<typeof props, 'value' | 'defaultValue' | 'onValueChange'>), disabled: allOff, id: undefined, placeholder: undefined };
  const rootRef = useRef<HTMLDivElement | null>(null);
  const controlRef = useRef<HTMLDivElement | null>(null);
  const startRef = useRef<HTMLDivElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const focusOpen = useRef<FocusOpenFlags>({ returning: false, opened: false });
  // The range that incomplete or reversed typing replaced, for `strict`.
  const dropped = useRef<Ends | null>(null);
  // Form resets remount the fields: a partly typed entry has no value the reset could change.
  const [resets, setResets] = useState(0);
  const baseId = useId();
  const labelId = `${baseId}label`;
  const descriptionId = `${baseId}description`;
  const errorId = `${baseId}error`;
  const warningId = `${baseId}warning`;
  const dialogId = `${baseId}dialog`;
  const firstRef = startOff ? endRef : startRef;

  // `defaultValue` is read once; an instant resolves when the zone does (after hydration without `timeZone`).
  const [defaultInput] = useState(() => props.defaultValue);
  const initial = rangeOf(defaultInput, zone, granularity, allowEmpty);
  const controlled = props.value !== undefined;
  // Uncontrolled and untouched (`undefined`): the resolved default.
  const [touched, setStored] = useControllableState<Ends | null | undefined, [TimeRangePickerValueChangeDetails]>(controlled ? rangeOf(props.value, zone, granularity, allowEmpty) : undefined, undefined, (next, details) => props.onValueChange?.((next ?? null) as TimeRangePickerValue<TimeRangeAllowEmpty> | null, details), 'value');
  const value = touched === undefined ? initial : touched;
  // Typed or chosen ends while the range is incomplete or reversed.
  const [partial, setPartial] = useState<Ends | null>(null);
  const current: Ends = partial ?? value ?? NO_ENDS;
  // The choice not yet applied; `undefined` shows the fields' ends.
  const [draft, setDraft] = useState<Ends | undefined>(undefined);
  const shown = draft ?? current;
  const min = timeOf(props.min, zone);
  const max = timeOf(props.max, zone);
  const seeds = Array.isArray(props.placeholderValue) ? (props.placeholderValue as readonly TimeInput[]) : [props.placeholderValue, props.placeholderValue];
  const placeholderValue: Ends = { start: timeOf(seeds[0], zone), end: timeOf(seeds[1], zone) };
  // The end Now sets: the one whose field opened the popup, then the one whose columns are in use.
  const [lastSide, setSide] = useState<Side>('start');
  const nowSide: Side = startOff ? 'end' : endOff ? 'start' : lastSide;

  const formatter = useMemo(() => {
    const options: Intl.DateTimeFormatOptions = typeof props.format === 'object' ? props.format : { hour: 'numeric', minute: '2-digit', ...(granularity === 'second' ? { second: '2-digit' } : null) };
    return new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC', ...(props.hourCycle ? { hourCycle: props.hourCycle } : null) });
  }, [locale, props.format, props.hourCycle, granularity]);
  const format = (t: PlainTime): string => formatter.format(Date.UTC(1970, 0, 1, t.hour, t.minute, t.second));

  const timeValidity = (t: PlainTime | null, side: Side): string => {
    if (!t) return '';
    if (min && compareTimes(t, min) < 0) return formatText(text.rangeUnderflow, { min: format(min) }, locale);
    if (max && compareTimes(t, max) > 0) return formatText(text.rangeOverflow, { max: format(max) }, locale);
    return props.isTimeDisabled?.(t, side) ? formatText(text.unavailable, {}, locale) : '';
  };
  let validity = value ? timeValidity(value.start, 'start') || timeValidity(value.end, 'end') : '';
  // Reversed ends that cannot be swapped (one is disabled) or came from outside.
  if (!validity && value?.start && value.end && ordered && reversed(value)) validity = endOff ? formatText(text.rangeOverflow, { max: format(value.end) }, locale) : formatText(text.rangeUnderflow, { min: format(value.start) }, locale);
  const invalid = Boolean(props.invalid) || validity !== '';

  const { open, mode, setOpen } = usePickerOpen(shared, rootRef);
  const [wasOpen, setWasOpen] = useState(false);
  if (open !== wasOpen) {
    setWasOpen(open);
    setDraft(undefined);
  }
  const lazy = useLazyModule(loadPopup, open);
  const isoOfTime = (t: PlainTime | null): string => {
    if (!t) return '';
    const p = (n: number): string => String(n).padStart(2, '0');
    return granularity === 'second' ? `${p(t.hour)}:${p(t.minute)}:${p(t.second)}` : `${p(t.hour)}:${p(t.minute)}`;
  };
  const isoOfRange = (r: Ends | null): string => (r ? `${isoOfTime(r.start)}/${isoOfTime(r.end)}` : '');
  const valueIso = isoOfRange(value);
  // A new range from outside replaces the typed ends.
  const [seenIso, setSeenIso] = useState(valueIso);
  if (seenIso !== valueIso) {
    setSeenIso(valueIso);
    if (value && partial) setPartial(null);
  }
  const field = usePickerField(shared, valueIso, invalid, rootRef);
  const commit = (next: Ends | null, source: ChangeSource, reason: TimeRangePickerValueChangeDetails['reason']): void => {
    dropped.current = null;
    setPartial(null);
    setDraft(undefined);
    if (isoOfRange(next) === valueIso) return;
    setStored(next, { source, reason, iso: isoOfRange(next) });
  };
  /** Shows ends that make no range yet; the value is empty meanwhile. */
  const showPartial = (ends: Ends, source: ChangeSource): void => {
    setPartial(ends);
    setDraft(undefined);
    if (!value) return;
    dropped.current = value;
    setStored(null, { source, reason: 'input', iso: '' });
  };
  /** Commits complete ends; reversed ones wait for Apply or blur, which swap them. */
  const settle = (ends: Ends, source: ChangeSource, reason: TimeRangePickerValueChangeDetails['reason']): void => {
    if (isRange(ends, allowEmpty) && !(swappable && reversed(ends))) commit(ends, source, reason);
    else showPartial(ends, source);
  };
  const onEnd = (side: Side, t: PlainTime | null, details: FieldChangeDetails): void => {
    settle({ ...current, [side]: t }, details.source, fieldReason(details));
  };

  const show = (source: ChangeSource, reason: 'trigger' | 'keyboard' | 'focus' | 'field' | 'api'): void => {
    const el = rootRef.current?.ownerDocument.activeElement as HTMLElement | null;
    returnFocus.current = el && controlRef.current?.contains(el) ? el : null;
    setSide(el && endRef.current?.contains(el) ? 'end' : 'start');
    setOpen(true, { source, reason });
  };
  const hide = (source: ChangeSource, reason: 'escape' | 'outside' | 'tab' | 'select' | 'apply' | 'cancel' | 'api' | 'trigger', refocus: boolean): void => {
    focusOpen.current.opened = false;
    setOpen(false, { source, reason });
    const doc = rootRef.current?.ownerDocument;
    const active = doc?.activeElement;
    if (refocus && (!active || active === doc?.body || inPicker(rootRef.current, dialogId, active))) {
      const target = returnFocus.current;
      if (target?.isConnected) target.focus();
      else triggerRef.current?.focus();
    }
  };
  const handle: PickerHandle = {
    get element() {
      return rootRef.current;
    },
    focus: (options) => focusFirst(firstRef.current, options),
    blur: () => {
      const el = rootRef.current?.ownerDocument.activeElement as HTMLElement | null;
      if (el && inPicker(rootRef.current, dialogId, el)) el.blur();
    },
    open: () => show('api', 'api'),
    close: () => hide('api', 'api', false),
  };
  useImperativeHandle(props.ref, () => handle);

  // What the popup offers for one end: `min`, `max`, `isTimeDisabled` and the order against a disabled end.
  const off = (t: PlainTime, side: Side, ends: Ends = shown): boolean => {
    if (timeValidity(t, side)) return true;
    if (!ordered) return false;
    if (side === 'start') return endOff && ends.end !== null && compareTimes(t, ends.end) > 0;
    return startOff && ends.start !== null && compareTimes(t, ends.start) < 0;
  };
  /** Whether the ends that are not disabled may be chosen. */
  const fits = (ends: Ends): boolean => (startOff || !ends.start || !off(ends.start, 'start', ends)) && (endOff || !ends.end || !off(ends.end, 'end', ends));
  /** The range Apply would commit; `null` while an end that may not be is empty, or one is disabled. */
  const applied = (): Ends | null => {
    const swap = swappable && reversed(shown);
    const ends: Ends = swap ? { start: shown.end, end: shown.start } : shown;
    return isRange(ends, allowEmpty) && fits(ends) ? ends : null;
  };
  const apply = (source: ChangeSource): void => {
    const next = applied();
    if (!next) return;
    commit(next, source, 'apply');
    hide(source, 'apply', true);
  };
  const choose = (side: Side, t: PlainTime, source: ChangeSource, reason: 'option' | 'now' = 'option'): void => {
    const next = { ...shown, [side]: t };
    setSide(side);
    if (confirm) setDraft(next);
    else settle(next, source, reason);
  };
  /** The current time down to the granularity, when the end it goes to takes it; only called in the client-only popup and its events. */
  const nowTime = (): PlainTime | null => {
    const t = timeOf(wallOf(Date.now(), zone ?? undefined), zone, granularity);
    return t && !off(t, nowSide) ? t : null;
  };
  const chooseNow = (source: ChangeSource): void => {
    const t = nowTime();
    if (!t) return;
    choose(nowSide, t, source, 'now');
    // The next press sets the other end while it is empty.
    const other: Side = nowSide === 'start' ? 'end' : 'start';
    if (shown[other] === null) setSide(other);
  };
  /** The range of a preset, a disabled end kept; `null` when it cannot be chosen. */
  const presetRange = (input: TimeRangeValue<TimeInput>): Ends | null => {
    const r = rangeOf(input, zone, granularity);
    const ends = r && { start: startOff ? current.start : r.start, end: endOff ? current.end : r.end };
    return ends && isRange(ends, allowEmpty) && !(ordered && reversed(ends)) && fits(ends) ? ends : null;
  };
  const choosePreset = (range: Ends, source: ChangeSource): void => {
    commit(range, source, 'preset');
    hide(source, 'select', true);
  };

  const editable = props.editable !== false;
  // A pasted range fills both ends; anything else is the field's own paste.
  const onPasteCapture = (e: ClipboardEvent<HTMLDivElement>): void => {
    if (props.readOnly || allOff || !editable) return;
    const pasted = e.clipboardData.getData('text');
    const parts = splitRangeText(pasted, typeof props.separator === 'string' ? props.separator : undefined) ?? splitRangeText(pasted, '-');
    const spec = fieldFormat(locale, granularity, { format: props.format, hourCycle: props.hourCycle, time: true });
    const [a, b] = (parts ?? []).map((p) => {
      const v = parseFieldText(p, { locale, field: spec });
      return v && plainTime(v.hour ?? 0, v.minute ?? 0, v.second ?? 0);
    });
    if (!a || !b) return;
    e.preventDefault();
    e.stopPropagation();
    const ends = { start: startOff ? current.start : a, end: endOff ? current.end : b };
    settle(swappable && reversed(ends) ? { start: ends.end, end: ends.start } : ends, 'keyboard', 'input');
  };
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
    if (inPicker(e.currentTarget, dialogId, e.relatedTarget)) return;
    props.onFocus?.(e);
    // Not on the trigger: its click follows the focus and would close the popup again.
    if (props.openOnFocus && !open && !focusOpen.current.returning && !(e.target as Element).classList.contains('salmon-picker__trigger')) {
      show('keyboard', 'focus');
      focusOpen.current.opened = true;
    }
  };
  const onRootBlur = (e: FocusEvent<HTMLDivElement>): void => {
    if (inPicker(e.currentTarget, dialogId, e.relatedTarget)) return;
    if (partial?.start && partial.end) {
      if (swappable && reversed(partial)) commit({ start: partial.end, end: partial.start }, 'keyboard', 'input');
    } else if (props.strict && partial) {
      // Typing it emptied the value, so the range before it comes back; two emptied fields stay empty.
      commit(partial.start || partial.end ? (value ?? dropped.current) : value, 'keyboard', 'strict');
    }
    props.onBlur?.(e);
    field.blur();
  };

  const empty = current.start === null && current.end === null;
  const [preview, setPreview] = usePreview<Ends>(props as PickerFieldProps, open, controlRef);
  const describedBy = cx(props['aria-describedby'], props.description ? descriptionId : null, field.message != null ? errorId : null, field.warnings != null ? warningId : null) || undefined;
  const placeholders = typeof props.placeholder === 'object' ? props.placeholder : null;
  const timeField = (side: Side) => {
    const disabled = side === 'start' ? startOff : endOff;
    const isDisabled = props.isTimeDisabled;
    const input = (
      <TimeField
        key={`${side}${resets}`}
        {...(defined({
          id: typeof props.id === 'object' ? props.id[side] : undefined,
          ref: side === 'start' ? startRef : endRef,
          size: 'md',
          className: cx('salmon-picker__field', !placeholders && `salmon-time-range-picker__${side}`),
          'aria-label': formatText(side === 'start' ? text.startTime : text.endTime, {}, locale),
          value: current[side],
          preview: preview?.[side] ?? undefined,
          onValueChange: (t: PlainTime | null, details: FieldChangeDetails) => onEnd(side, t ? timeOf(t, null, granularity) : null, details),
          granularity,
          locale,
          format: props.format,
          hourCycle: props.hourCycle,
          min: min ?? undefined,
          max: max ?? undefined,
          placeholderValue: placeholderValue[side] ?? undefined,
          isTimeDisabled: isDisabled ? (t: PlainTime) => isDisabled(t, side) : undefined,
          strict: props.strict,
          autoFocus: side === (startOff ? 'end' : 'start') && props.autoFocus && resets === 0,
          disabled,
          readOnly: props.readOnly || !editable,
          invalid: props.invalid || field.failed || (value !== null && ordered && reversed(value)),
          // An end allowed empty is not required, unless both are (then one of them is).
          required: field.required && (!allowEmpty[side === 'start' ? 0 : 1] || allowEmpty[side === 'start' ? 1 : 0]),
          'aria-describedby': describedBy,
          onClick: !editable && !disabled && !props.readOnly ? onFieldClick : undefined,
        }) as unknown as TimeFieldProps)}
      />
    );
    if (!placeholders) return input;
    return (
      <span className={cx('salmon-picker__cell', `salmon-time-range-picker__${side}`)} data-preview={preview?.[side] ? '' : undefined}>
        {input}
        {current[side] === null ? (
          <span className="salmon-picker__placeholder" aria-hidden="true">
            {placeholders[side === 'start' ? 0 : 1]}
          </span>
        ) : null}
      </span>
    );
  };
  const onInvalid = (first: boolean, end: HTMLElement | null): void => {
    props.onInvalid?.();
    if (first) focusFirst(end);
  };
  const onReset = (): void => {
    if (controlled) return;
    commit(initial, 'api', 'reset');
    setResets((n) => n + 1);
  };
  const formProps = { form: props.form, required: props.required, validity, onInvalid: (first: boolean) => onInvalid(first, firstRef.current), onReset } as const;
  return (
    <div
      ref={rootRef}
      className={cx('salmon-time-range-picker', 'salmon-picker', props.className)}
      data-salmon-field=""
      style={props.style}
      dir={props.dir}
      data-size={props.size ?? 'md'}
      data-full-width={props.fullWidth ? '' : undefined}
      data-open={open ? '' : undefined}
      data-disabled={allOff ? '' : undefined}
      data-readonly={props.readOnly ? '' : undefined}
      data-invalid={field.bad ? '' : undefined}
      data-empty={empty ? '' : undefined}
      data-preview={preview ? '' : undefined}
      {...appearance(shared)}
      {...field.attrs}
      onPointerDownCapture={() => {
        focusOpen.current.opened = false;
      }}
      onFocus={onRootFocus}
      onBlur={onRootBlur}
    >
      <PickerLabel id={labelId} tooltip={field.tooltip} onClick={() => focusFirst(firstRef.current)}>
        {props.label}
      </PickerLabel>
      <div
        {...domRest(props, PICKER_CALLBACKS)}
        ref={controlRef}
        id={typeof props.id === 'string' ? props.id : undefined}
        role="group"
        className="salmon-picker__control"
        data-salmon-control=""
        data-clearable={props.clearable !== false && !startOff && !endOff && !props.readOnly ? '' : undefined}
        aria-label={props['aria-label']}
        aria-labelledby={props['aria-labelledby'] ?? (props.label ? labelId : undefined)}
        onKeyDownCapture={onControlKeyDown}
        onPasteCapture={onPasteCapture}
      >
        {adornment(props.startAdornment, 'start')}
        {timeField('start')}
        <span className="salmon-time-range-picker__separator" aria-hidden="true">
          {props.separator ?? '–'}
        </span>
        {timeField('end')}
        {typeof props.placeholder === 'string' && props.placeholder && empty ? (
          <span className="salmon-picker__placeholder" aria-hidden="true">
            {props.placeholder}
          </span>
        ) : null}
        {adornment(props.endAdornment, 'end')}
        {props.clearable !== false && !empty && !startOff && !endOff && !props.readOnly ? (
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
          data-icon="time"
          aria-label={formatText(text.chooseRange, {}, locale)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? dialogId : undefined}
          disabled={allOff}
          aria-disabled={props.readOnly || undefined}
          onClick={(e) => {
            if (props.readOnly) return;
            if (open) hide(sourceOf(e), 'trigger', true);
            else show(sourceOf(e), 'trigger');
          }}
        >
          {props.triggerIcon}
        </button>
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
          <FormValue {...formProps} required={props.required && (!allowEmpty[0] || value === null)} disabled={startOff} name={props.startName} value={isoOfTime(value?.start ?? null)} />
          <FormValue {...formProps} required={props.required && (!allowEmpty[1] || value === null)} disabled={endOff} name={props.endName} value={isoOfTime(value?.end ?? null)} validity="" onInvalid={(first) => onInvalid(first, endRef.current)} onReset={undefined} />
        </>
      ) : props.name !== undefined || props.required ? (
        <FormValue {...formProps} disabled={allOff} name={props.name} value={valueIso} />
      ) : null}
      {open && mode && lazy ? (
        <lazy.TimeRangePickerPopup
          shell={{
            ...panelProps(props),
            id: dialogId,
            mode,
            role: 'dialog',
            anchorRef: controlRef,
            insideRef: rootRef,
            focusOpen,
            className: 'salmon-picker__popup salmon-time-range-picker__popup',
            'aria-label': formatText(text.chooseRange, {}, locale),
            onDismiss: (reason) => hide(reason === 'outside' ? 'pointer' : 'keyboard', reason, reason === 'escape'),
          }}
          id={`${dialogId}columns`}
          columns={{
            locale,
            granularity,
            format: props.format,
            hourCycle: props.hourCycle,
            hourStep: props.hourStep,
            minuteStep: props.minuteStep,
            secondStep: props.secondStep,
            hideDisabledOptions: props.hideDisabledOptions,
            changeOnScroll: props.changeOnScroll,
          }}
          ends={(['start', 'end'] as const)
            .filter((side) => !(side === 'start' ? startOff : endOff))
            .map((side) => ({
              side,
              title: formatText(side === 'start' ? text.startTime : text.endTime, {}, locale),
              value: shown[side],
              placeholderValue: placeholderValue[side],
              isDisabled: (t: PlainTime) => off(t, side),
            }))}
          onChange={choose}
          side={nowSide}
          onSide={setSide}
          onHover={setPreview}
          presets={props.presets}
          presetsLabel={formatText(text.presets, {}, locale)}
          shown={shown}
          presetRange={presetRange}
          onPreset={choosePreset}
          nowDisabled={() => nowTime() === null}
          onEnter={() => (confirm ? apply('keyboard') : hide('keyboard', 'select', true))}
          actions={{
            renderAction: props.renderAction,
            now: props.showNowButton ? formatText(text.now, {}, locale) : undefined,
            onNow: chooseNow,
            cancel: confirm || mode === 'modal' ? formatText(text.cancel, {}, locale) : undefined,
            apply: confirm ? formatText(text.apply, {}, locale) : undefined,
            applyDisabled: applied() === null,
            onCancel: (source) => hide(source, 'cancel', true),
            onApply: apply,
          }}
        />
      ) : null}
    </div>
  );
}
