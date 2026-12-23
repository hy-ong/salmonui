'use client';

// DatePicker: a segmented `DateField`,
// a trigger (`aria-haspopup="dialog"`) and a popup dialog holding
// `Calendar`, plus a `TimeField` and a time listbox for the time
// granularities (the DateTimePicker fold). APG "Date Picker Dialog".

import { useId, useImperativeHandle, useMemo, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactElement, type ReactNode, type Ref } from 'react';
import { compare, isInstant, offsetAt, plainDate, plainDateTime, plainTime, resolveCalendar, toEpoch, toPlainDate, toPlainDateTime, toPlainTime, wallOf, type DateFormat, type DateInput, type ParseFn, type PlainDate, type PlainDateTime, type PlainTime, type TimeInput, type WeekRule, type WeekdayFormat } from '@salmonui/core/internal/dates/index';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { isPeriod, periodText, weekSettings } from '../internal/period.js';
import { isoOf, TIME_GRANULARITIES, valueOf, type PickerCalendarProps, type PickerGranularity } from '../internal/picker-values.js';
import { DateField, type DateFieldProps } from '../date-field/DateField.js';
import type { FieldChangeDetails } from '../date-field/types.js';

export { isoOf, valueOf };
import { useControllableState } from '@salmonui/core/internal/controllable';
import { NULL_CONTROL, useFormControl } from '@salmonui/core/internal/field/form-control';
import {
  adornment,
  appearance,
  cx,
  domRest,
  focusFirst,
  formatText,
  FormValue,
  inPicker,
  PickerLabel,
  PickerWarning,
  defined,
  fieldReason,
  panelProps,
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
import { compareTimes } from '../internal/time-list.js';
import type { TimeColumnsOptions } from '../internal/time-columns.js';
import { DatePickerMultiple, type DatePickerMultipleProps, type DatePickerTagContext } from './DatePickerMultiple.js';

export type { DatePickerMultipleProps, DatePickerTagContext };

export type DatePickerGranularity = PickerGranularity;

/** UI strings of `DatePicker` (`localeText`). */
export interface DatePickerLocaleText {
  readonly chooseDate: PickerMessage;
  readonly chooseDateTime: PickerMessage;
  readonly clear: PickerMessage;
  readonly close: PickerMessage;
  readonly time: PickerMessage;
  readonly timeList: PickerMessage;
  /** Validity message for a value before `min` (`{min}`). */
  readonly rangeUnderflow: PickerMessage;
  /** Validity message for a value after `max` (`{max}`). */
  readonly rangeOverflow: PickerMessage;
  readonly unavailable: PickerMessage;
  readonly now: PickerMessage;
  readonly apply: PickerMessage;
  readonly cancel: PickerMessage;
  /** Accessible name of the preset list. */
  readonly presets: PickerMessage;
  /** Accessible name of the remove button of a date (`{date}`; `selectionMode="multiple"`). */
  readonly removeDate: PickerMessage;
  /** The dates past `maxVisibleValues` (`{count}`; `selectionMode="multiple"`). */
  readonly moreDates: PickerMessage;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly datePicker?: Partial<DatePickerLocaleText> | undefined;
  }
}

export const DATE_PICKER_DEFAULT_LOCALE_TEXT: DatePickerLocaleText = Object.freeze({
  chooseDate: 'Choose date',
  chooseDateTime: 'Choose date and time',
  clear: 'Clear',
  close: 'Close',
  time: 'Time',
  timeList: 'Times',
  rangeUnderflow: 'Choose {min} or later.',
  rangeOverflow: 'Choose {max} or earlier.',
  unavailable: 'This date is not available.',
  now: 'Now',
  apply: 'Apply',
  cancel: 'Cancel',
  presets: 'Presets',
  removeDate: 'Remove {date}',
  moreDates: '+{count}',
});

/** Second argument of `onValueChange`. */
export interface DatePickerValueChangeDetails {
  readonly source: ChangeSource;
  readonly reason: 'input' | 'calendar' | 'time' | 'preset' | 'now' | 'apply' | 'clear' | 'reset' | 'strict';
  /** The form value (`YYYY-MM-DD`, the first day for a week or quarter, `YYYY-MM`, `YYYY`, `YYYY-MM-DDTHH:mm[:ss]` with an offset when `timeZone` is given; `''` when empty). */
  readonly iso: string;
  /** The instant of a date-time value in the resolved time zone. */
  readonly epochMilliseconds?: number | undefined;
}

/** The popup `Calendar` props a `DatePicker` forwards. */
export type DatePickerCalendarProps = PickerCalendarProps;

/** A preset date. Function values are evaluated when the popup opens. */
export interface DatePreset {
  readonly label: ReactNode;
  readonly value: DateInput | (() => DateInput);
}

export interface DatePickerProps extends PickerFieldProps, DatePickerCalendarProps, TimeColumnsOptions {
  /** `'multiple'` picks several dates (`DatePickerMultipleProps`). */
  readonly selectionMode?: 'single' | undefined;
  /** A `PlainDate` or `PlainDateTime` (what `onValueChange` passes), fields, an ISO string or a `Date` instant. */
  readonly value?: DateInput | null | undefined;
  readonly defaultValue?: DateInput | null | undefined;
  /** `PlainDate` for `'year' | 'quarter' | 'month' | 'week' | 'day'` (the first day of the period), `PlainDateTime` for `'hour' | 'minute' | 'second'`. */
  readonly onValueChange?: ((value: PlainDate | PlainDateTime | null, details: DatePickerValueChangeDetails) => void) | undefined;
  /** Deepest segment; also the deepest calendar view and the time part. Default `'day'`. */
  readonly granularity?: DatePickerGranularity | undefined;
  readonly min?: DateInput | null | undefined;
  readonly max?: DateInput | null | undefined;
  /** Display format of the field: `Intl` options, a skeleton (`'yMMMd'`) or a pattern (`'dd/MM/yyyy'`); the segments follow it. */
  readonly format?: DateFormat | undefined;
  /** Extra patterns accepted when typing over or pasting a whole value. */
  readonly inputFormats?: readonly string[] | undefined;
  /** Custom text parser for paste. */
  readonly parse?: ParseFn | undefined;
  /** Segment seed and popup position without a value. */
  readonly placeholderValue?: DateInput | null | undefined;
  /** Dates to choose with one click, next to the calendar. */
  readonly presets?: readonly DatePreset[] | undefined;
  /**
   * `true`: a choice in the popup waits for Apply; closing without it drops
   * the choice. Default `true` with time columns, else `false`.
   */
  readonly confirm?: boolean | undefined;
  /**
   * The time part of the popup: a column per unit, or one list of times every
   * `timeStep` minutes. Default `'columns'`, or `'list'` with `timeStep`.
   */
  readonly timePanel?: 'columns' | 'list' | undefined;
  /** A Now button in the popup of a time granularity. Default `true`. */
  readonly showNowButton?: boolean | undefined;
  /** Disabled times of a day (`null` before one is chosen). */
  readonly isTimeDisabled?: ((time: PlainTime, date: PlainDate | null) => boolean) | undefined;
  /** Minutes between time list options (default 30). */
  readonly timeStep?: number | undefined;
  /** Daily time window. */
  readonly minTime?: TimeInput | null | undefined;
  readonly maxTime?: TimeInput | null | undefined;
  readonly localeText?: Partial<DatePickerLocaleText> | undefined;
  readonly ref?: Ref<PickerHandle> | undefined;
}


type PopupModule = typeof import('./popup.js');
/** The popup (calendar, time list, overlay) is a lazy chunk, preloaded when idle after mount. */
const loadPopup = (): Promise<PopupModule> => import('./popup.js');

const timeOfInput = (input: unknown): PlainTime | null => (input === null || input === undefined ? null : toPlainTime(input));

/**
 * With `selectionMode="multiple"` the value is an array of dates. The last
 * signature, for one date, is the one `ComponentProps` and `lazy` see.
 */
export function DatePicker(props: DatePickerMultipleProps): ReactElement;
export function DatePicker(props: DatePickerProps): ReactElement;
export function DatePicker(props: DatePickerProps | DatePickerMultipleProps): ReactElement {
  return props.selectionMode === 'multiple' ? <DatePickerMultiple {...props} /> : <DatePickerSingle {...(props as DatePickerProps)} />;
}

function DatePickerSingle(ownProps: DatePickerProps) {
  const props = useFormControl(ownProps, NULL_CONTROL, true);
  const locale = useLocale(props.locale) ?? 'en-US';
  const granularity = props.granularity ?? 'day';
  const withTime = TIME_GRANULARITIES.has(granularity);
  const columns = withTime && (props.timePanel ?? (props.timeStep === undefined ? 'columns' : 'list')) === 'columns';
  const confirm = props.confirm ?? columns;
  const week = weekSettings(locale, props.firstDayOfWeek, props.weekRule);
  const zone = useTimeZone(props.timeZone);
  const toValue = (input: unknown, z: string | null = zone): PlainDate | PlainDateTime | null => valueOf(input, granularity, z, week.firstDay);
  const text = { ...DATE_PICKER_DEFAULT_LOCALE_TEXT, ...useLocaleText('datePicker', props.localeText) };
  const rootRef = useRef<HTMLDivElement | null>(null);
  const controlRef = useRef<HTMLDivElement | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const timeRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const focusOpen = useRef<FocusOpenFlags>({ returning: false, opened: false });
  // Form resets remount the field: a partly typed entry has no value the reset could change.
  const [resets, setResets] = useState(0);
  const baseId = useId();
  const id = props.id ?? `${baseId}field`;
  const labelId = `${baseId}label`;
  const descriptionId = `${baseId}description`;
  const errorId = `${baseId}error`;
  const warningId = `${baseId}warning`;
  const dialogId = `${baseId}dialog`;
  const listId = `${baseId}times`;

  // `defaultValue` is read once; an instant resolves when the zone does (after hydration without `timeZone`).
  const [defaultInput] = useState(() => props.defaultValue);
  const initial = toValue(defaultInput);
  const controlled = props.value !== undefined;
  // Uncontrolled and untouched (`undefined`): the resolved default.
  const [touched, setStored] = useControllableState<PlainDate | PlainDateTime | null | undefined, [DatePickerValueChangeDetails]>(controlled ? toValue(props.value) : undefined, undefined, (next, details) => props.onValueChange?.(next ?? null, details), 'value');
  const value = touched === undefined ? initial : touched;
  const min = valueOf(props.min, withTime ? 'second' : 'day', zone);
  const max = valueOf(props.max, withTime ? 'second' : 'day', zone);
  const minTime = timeOfInput(props.minTime);
  const maxTime = timeOfInput(props.maxTime);
  const placeholderValue = valueOf(props.placeholderValue, withTime ? 'second' : 'day', zone);

  // Display labels for validity messages.
  const labelFormat = useMemo(
    () => new Intl.DateTimeFormat(locale, { timeZone: 'UTC', calendar: resolveCalendar(locale, props.calendar), ...(granularity === 'year' ? { year: 'numeric' } : granularity === 'month' ? { year: 'numeric', month: 'long' } : { dateStyle: 'medium' }), ...(withTime ? { timeStyle: 'short' } : null) }),
    [locale, props.calendar, granularity, withTime],
  );
  const label = (v: PlainDate & Partial<PlainTime>): string => (isPeriod(granularity) ? periodText(v, granularity, week) : labelFormat.format(Date.UTC(v.year, v.month - 1, v.day, v.hour ?? 0, v.minute ?? 0, v.second ?? 0)));
  const timeFormat = useMemo(() => new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', ...(granularity === 'second' ? { second: '2-digit' } : null), timeZone: 'UTC', ...(props.hourCycle ? { hourCycle: props.hourCycle } : null) }), [locale, granularity, props.hourCycle]);
  const formatTime = (t: PlainTime): string => timeFormat.format(Date.UTC(1970, 0, 1, t.hour, t.minute, t.second));

  // Dates compare as periods: a value in the month or week of `min` is in range.
  const cmp = (a: PlainDate & Partial<PlainTime>, b: PlainDate & Partial<PlainTime>): number => (withTime ? compare(a, b) : compare(toValue(a, null) as PlainDate, toValue(b, null) as PlainDate));
  /** Why a value cannot be chosen (`''` when it can). */
  const problemOf = (v: PlainDate | PlainDateTime | null): string => {
    if (v === null) return '';
    if (min && cmp(v, min) < 0) return formatText(text.rangeUnderflow, { min: label(min) }, locale);
    if (max && cmp(v, max) > 0) return formatText(text.rangeOverflow, { max: label(max) }, locale);
    const day = toPlainDate(v) as PlainDate;
    const t = withTime ? (v as PlainDateTime) : null;
    const off = props.isDateDisabled?.(day) || (t && ((minTime && compareTimes(t, minTime) < 0) || (maxTime && compareTimes(t, maxTime) > 0) || props.isTimeDisabled?.(plainTime(t.hour, t.minute, t.second), day)));
    return off ? formatText(text.unavailable, {}, locale) : '';
  };
  const validity = problemOf(value);
  const invalid = Boolean(props.invalid) || validity !== '';

  const { open, mode, setOpen } = usePickerOpen(props, rootRef);
  const lazy = useLazyModule(loadPopup, open);
  // `confirm`: the choice in the popup until Apply (`undefined`: none yet). Opening, closing and any new value drop it.
  const [draft, setDraft] = useState<PlainDate | PlainDateTime | null | undefined>(undefined);
  const openKey = `${open}/${isoOf(value, granularity)}`;
  const [draftKey, setDraftKey] = useState(openKey);
  if (draftKey !== openKey) {
    setDraftKey(openKey);
    setDraft(undefined);
  }
  const shown = draft === undefined || draftKey !== openKey ? value : draft;
  const [preview, setPreview] = usePreview<PlainDate | PlainDateTime>(props, open, controlRef);
  /** A day of the calendar; with a time, the time part (or the placeholder's, or the window start) stays. */
  const onDay = (date: PlainDate): PlainDate | PlainDateTime | null => {
    if (!withTime) return toValue(date, null);
    const t = (shown as PlainDateTime | null) ?? (placeholderValue as PlainDateTime | null) ?? minTime ?? plainTime(0, 0);
    return plainDateTime(date, plainTime(t.hour, t.minute, t.second ?? 0));
  };
  /** A time of the popup on the chosen day; `null` while the list has no day to put it on. */
  const atTime = (t: PlainTime): PlainDate | PlainDateTime | null => {
    const base = shown ?? placeholderValue;
    // Columns: a time without a day goes on today, or the nearest day in range.
    const today = columns && !base ? wallOf(Date.now(), zone ?? undefined) : null;
    const date = base ? toPlainDate(base) : today && toPlainDate(min && compare(today, min) < 0 ? min : max && compare(today, max) > 0 ? max : today);
    return date && toValue(plainDateTime(date, t), null);
  };

  // ISO and instant of a value.
  const detailsOf = (next: PlainDate | PlainDateTime | null): { iso: string; epochMilliseconds?: number } => {
    const epoch = next && withTime && zone ? toEpoch(next as PlainDateTime, zone) : null;
    if (epoch === null) return { iso: isoOf(next, granularity) };
    // The wall time of the instant: a time in a DST gap resolves forward.
    const offset = props.timeZone ? (offsetAt(epoch, zone as string) ?? undefined) : undefined;
    return { iso: isoOf(wallOf(epoch, zone as string), granularity, offset), epochMilliseconds: epoch };
  };
  const commit = (next: PlainDate | PlainDateTime | null, source: ChangeSource, reason: DatePickerValueChangeDetails['reason']): void => {
    if (next === value || (next && value && compare(next, value) === 0)) return;
    setStored(next, { source, reason, ...detailsOf(next) });
  };
  /** A choice in the popup: the draft with `confirm`, else the value; `close` ends a complete one. */
  const choose = (next: PlainDate | PlainDateTime | null, source: ChangeSource, reason: 'calendar' | 'time', close: boolean): void => {
    if (confirm) return setDraft(next);
    commit(next, source, reason);
    if (close) hide(source, 'select', true);
  };
  const field = usePickerField(props, detailsOf(value).iso, invalid, rootRef);

  const show = (source: ChangeSource, reason: 'trigger' | 'keyboard' | 'focus' | 'field' | 'api'): void => {
    const el = rootRef.current?.ownerDocument.activeElement as HTMLElement | null;
    returnFocus.current = el && controlRef.current?.contains(el) ? el : null;
    setOpen(true, { source, reason });
  };
  const hide = (source: ChangeSource, reason: 'escape' | 'outside' | 'tab' | 'select' | 'apply' | 'cancel' | 'api' | 'trigger', refocus: boolean): void => {
    focusOpen.current.opened = false;
    setOpen(false, { source, reason });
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
    focus: (options) => focusFirst(fieldRef.current, options),
    blur: () => {
      const el = rootRef.current?.ownerDocument.activeElement as HTMLElement | null;
      if (el && inPicker(rootRef.current, dialogId, el)) el.blur();
    },
    open: () => show('api', 'api'),
    close: () => hide('api', 'api', false),
  };
  useImperativeHandle(props.ref, () => handle);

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
    if (props.openOnFocus && !open && !focusOpen.current.returning && (e.target as Element) !== triggerRef.current) {
      show('keyboard', 'focus');
      focusOpen.current.opened = true;
    }
  };
  const onRootBlur = (e: FocusEvent<HTMLDivElement>): void => {
    if (inPicker(e.currentTarget, dialogId, e.relatedTarget)) return;
    props.onBlur?.(e);
    field.blur();
  };

  const { isDateDisabled } = props;
  const editable = props.editable !== false;
  // `editable={false}`: a click on the field toggles the popup, unless the focus of the same press just opened it.
  const onFieldClick = (): void => {
    if (focusOpen.current.opened) focusOpen.current.opened = false;
    else if (open) hide('pointer', 'trigger', false);
    else show('pointer', 'field');
  };
  const empty = value === null;
  const describedBy = cx(props['aria-describedby'], props.description ? descriptionId : null, field.message != null ? errorId : null, field.warnings != null ? warningId : null) || undefined;
  return (
    <div
      ref={rootRef}
      className={cx('salmon-date-picker', 'salmon-picker', props.className)}
      data-salmon-field=""
      style={props.style}
      dir={props.dir}
      data-size={props.size ?? 'md'}
      {...appearance(props)}
      data-full-width={props.fullWidth ? '' : undefined}
      data-open={open ? '' : undefined}
      data-disabled={props.disabled ? '' : undefined}
      data-readonly={props.readOnly ? '' : undefined}
      data-invalid={field.bad ? '' : undefined}
      data-empty={empty ? '' : undefined}
      data-preview={preview ? '' : undefined}
      {...field.attrs}
      data-granularity={granularity}
      onPointerDownCapture={() => {
        focusOpen.current.opened = false;
      }}
      onFocus={onRootFocus}
      onBlur={onRootBlur}
    >
      <PickerLabel id={labelId} tooltip={field.tooltip} onClick={() => focusFirst(fieldRef.current)}>
        {props.label}
      </PickerLabel>
      <div {...domRest(props, PICKER_CALLBACKS)} ref={controlRef} className="salmon-picker__control" data-salmon-control="" data-clearable={props.clearable !== false && !props.disabled && !props.readOnly ? '' : undefined} onKeyDownCapture={onControlKeyDown}>
        {adornment(props.startAdornment, 'start')}
        <DateField
          key={resets}
          {...(defined({
            id,
            ref: fieldRef,
            className: 'salmon-picker__field',
            size: 'md',
            value,
            preview: preview ?? undefined,
            onValueChange: (next: PlainDate | PlainDateTime | null, details: FieldChangeDetails) => commit(next ? toValue(next, null) : null, details.source, fieldReason(details)),
            granularity,
            firstDayOfWeek: props.firstDayOfWeek,
            weekRule: props.weekRule,
            locale,
            format: props.format,
            inputFormats: props.inputFormats,
            parse: props.parse,
            hourCycle: props.hourCycle,
            min: min ?? undefined,
            max: max ?? undefined,
            // The field of a time granularity passes date-times; the prop takes dates.
            isDateDisabled: isDateDisabled && ((d: PlainDate) => isDateDisabled(toPlainDate(d) as PlainDate)),
            strict: props.strict,
            autoFocus: props.autoFocus && resets === 0,
            disabled: props.disabled,
            readOnly: props.readOnly || !editable,
            // `minTime`, `maxTime` and `isTimeDisabled` are checked here only.
            invalid: field.bad,
            required: field.required,
            placeholderValue: placeholderValue ?? undefined,
            'aria-label': props['aria-label'],
            'aria-labelledby': props['aria-labelledby'] ?? (props.label ? labelId : undefined),
            'aria-describedby': describedBy,
            onClick: !editable && !props.disabled && !props.readOnly ? onFieldClick : undefined,
          }) as unknown as DateFieldProps)}
        />
        {props.placeholder && empty ? (
          <span className="salmon-picker__placeholder" aria-hidden="true">
            {props.placeholder}
          </span>
        ) : null}
        {adornment(props.endAdornment, 'end')}
        {props.clearable !== false && !empty && !props.disabled && !props.readOnly ? (
          <button
            type="button"
            className="salmon-picker__clear"
            aria-label={formatText(text.clear, {}, locale)}
            tabIndex={-1}
            onClick={(e) => {
              commit(null, sourceOf(e), 'clear');
              props.onClear?.();
              focusFirst(fieldRef.current);
            }}
          />
        ) : null}
        <button
          ref={triggerRef}
          type="button"
          className="salmon-picker__trigger"
          data-icon="calendar"
          aria-label={formatText(withTime ? text.chooseDateTime : text.chooseDate, {}, locale)}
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
      {props.name !== undefined || props.required ? (
        <FormValue
          name={props.name}
          form={props.form}
          value={detailsOf(value).iso}
          required={props.required}
          disabled={props.disabled}
          validity={validity}
          onInvalid={(first) => {
            props.onInvalid?.();
            if (first) focusFirst(fieldRef.current);
          }}
          onReset={() => {
            setResets((n) => n + 1);
            if (controlled) return;
            commit(initial, 'api', 'reset');
          }}
        />
      ) : null}
      {open && mode && lazy ? (
        <lazy.DatePickerPopup
          shell={{ ...panelProps(props), id: dialogId, mode, role: 'dialog', anchorRef: controlRef, insideRef: rootRef, focusOpen, className: 'salmon-picker__popup salmon-date-picker__popup', 'aria-label': formatText(withTime ? text.chooseDateTime : text.chooseDate, {}, locale), onDismiss: (reason) => hide(reason === 'outside' ? 'pointer' : 'keyboard', reason, reason === 'escape') }}
          {...props}
          mode={mode}
          value={shown}
          granularity={granularity}
          columns={columns}
          confirm={confirm}
          firstDay={week.firstDay}
          problemOf={problemOf}
          min={min}
          max={max}
          minTime={minTime}
          maxTime={maxTime}
          placeholderValue={placeholderValue}
          zone={zone}
          text={text}
          listId={listId}
          timeRef={timeRef}
          formatTime={formatTime}
          onHover={setPreview}
          onDay={onDay}
          atTime={atTime}
          onDate={(date, source) => {
            choose(onDay(date), source, 'calendar', !withTime);
            // The columns are in reach; the list is edited from its time field.
            if (withTime && !columns) requestAnimationFrame(() => focusFirst(timeRef.current));
          }}
          onTime={(t, source, close) => {
            const next = atTime(t);
            if (next) choose(next, source, 'time', close);
          }}
          onCommit={(next, source, reason) => {
            commit(toValue(next, null), source, reason);
            hide(source, reason === 'apply' ? 'apply' : 'select', true);
          }}
          onCancel={(source) => hide(source, 'cancel', true)}
          onClose={(source) => hide(source, 'escape', true)}
        />
      ) : null}
    </div>
  );
}

