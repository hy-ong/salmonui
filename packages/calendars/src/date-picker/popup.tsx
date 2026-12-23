'use client';

// DatePicker popup (lazy chunk): Calendar, and
// for the time granularities a TimeField and the time list, inside the
// picker popup. Loaded when idle after mount (DatePicker.tsx).

import { useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { compare, plainTime, toPlainDate, toPlainTime, wallOf, type PlainDate, type PlainDateTime, type PlainTime } from '@salmonui/core/internal/dates/index';
import { useLocale } from '@salmonui/core/internal/locale';
import { Calendar, type CalendarSingleProps } from '../calendar.js';
import { TimeField, type TimeFieldProps } from '../date-field/TimeField.js';
import { defined, formatText, sourceOf, type ChangeSource, type PickerPanelProps } from '../internal/picker.js';
import { PickerActions, PickerFooter, PickerPopup, useActiveDescendant, type PickerPopupProps } from '../internal/picker-popup.js';
import { headerProps, TIME_GRANULARITIES, valueOf } from '../internal/picker-values.js';
import { PresetList } from '../internal/PresetList.js';
import { TimeColumns } from '../internal/TimeColumns.js';
import type { TimeColumnsOptions } from '../internal/time-columns.js';
import { TimeList } from '../internal/TimeList.js';
import { compareTimes, nearestOption, timeListKey, timeOfDayMs, timeOptions } from '../internal/time-list.js';
import type { DatePickerCalendarProps, DatePickerGranularity, DatePickerLocaleText, DatePickerProps, DatePreset } from './DatePicker.js';

type ContentProps = PopupContentProps;

type Value = PlainDate | PlainDateTime;

interface PopupContentProps extends DatePickerCalendarProps, TimeColumnsOptions, Pick<PickerPanelProps, 'renderAction'> {
  readonly mode: 'popover' | 'modal';
  readonly value: PlainDate | PlainDateTime | null;
  readonly granularity: DatePickerGranularity;
  /** The time part is columns, not a list. */
  readonly columns: boolean;
  readonly confirm: boolean;
  readonly firstDay: number;
  readonly presets?: readonly DatePreset[] | undefined;
  readonly showNowButton?: boolean | undefined;
  readonly isTimeDisabled?: DatePickerProps['isTimeDisabled'];
  readonly format?: DatePickerProps['format'];
  /** Why a value cannot be chosen (`''` when it can). */
  readonly problemOf: (v: Value | null) => string;
  readonly min: PlainDate | PlainDateTime | null;
  readonly max: PlainDate | PlainDateTime | null;
  readonly minTime: PlainTime | null;
  readonly maxTime: PlainTime | null;
  readonly placeholderValue: PlainDate | PlainDateTime | null;
  readonly zone: string | null;
  readonly timeZone?: string | undefined;
  readonly locale?: string | undefined;
  readonly hourCycle?: 'h12' | 'h23' | undefined;
  readonly timeStep?: number | undefined;
  readonly text: DatePickerLocaleText;
  readonly listId: string;
  readonly timeRef: { current: HTMLDivElement | null };
  readonly formatTime: (t: PlainTime) => string;
  /** The value under the pointer (`previewValue`). */
  readonly onHover?: ((value: Value | null) => void) | undefined;
  /** The value a day of the calendar, or a time, gives. */
  onDay(date: PlainDate): Value | null;
  atTime(time: PlainTime): Value | null;
  onDate(date: PlainDate, source: ChangeSource): void;
  onTime(time: PlainTime, source: ChangeSource, close: boolean): void;
  onCommit(value: Value, source: ChangeSource, reason: 'preset' | 'now' | 'apply'): void;
  onCancel(source: ChangeSource): void;
  onClose(source: ChangeSource): void;
}

/** Popup body: mounted only while open, so "today" is computed on the client after a user action. */
function DatePickerPopupContent(props: PopupContentProps) {
  const { value, min, max, minTime, maxTime, granularity } = props;
  const locale = useLocale(props.locale) ?? 'en-US';
  const withTime = TIME_GRANULARITIES.has(granularity);
  const showToday = props.showTodayButton ?? granularity === 'day';
  const dayOf = (v: PlainDate | PlainDateTime | null): PlainDate | null => (v ? toPlainDate(v) : null);
  const selectedDay = dayOf(value);

  // The time list honors the daily window and, on the boundary days, `min` / `max`.
  const day = selectedDay ?? dayOf(props.placeholderValue);
  const lo = [minTime, day && min && compare(day, toPlainDate(min) as PlainDate) === 0 && withTime ? toPlainTime(min as PlainDateTime) : null].filter((t): t is PlainTime => t !== null).sort((a, b) => compareTimes(b, a))[0] ?? null;
  const hi = [maxTime, day && max && compare(day, toPlainDate(max) as PlainDate) === 0 && withTime ? toPlainTime(max as PlainDateTime) : null].filter((t): t is PlainTime => t !== null).sort(compareTimes)[0] ?? null;
  const step = granularity === 'hour' ? Math.max(60, props.timeStep ?? 60) : (props.timeStep ?? 30);
  const loKey = lo ? timeOfDayMs(lo) : -1;
  const hiKey = hi ? timeOfDayMs(hi) : -1;
  const options = useMemo(() => (withTime ? timeOptions(step, loKey >= 0 ? msTime(loKey) : null, hiKey >= 0 ? msTime(hiKey) : null) : []), [withTime, step, loKey, hiKey]);
  const time = withTime && value ? toPlainTime(value as PlainDateTime) : null;
  // Preset functions run once per open, on the client.
  const [presets] = useState(() => (props.presets ?? []).map((preset) => ({ label: preset.label, value: valueOf(typeof preset.value === 'function' ? preset.value() : preset.value, granularity, props.zone, props.firstDay) })));
  const now = props.showNowButton !== false && withTime ? valueOf(wallOf(Date.now(), props.zone ?? undefined), granularity, null) : null;
  const timeOff = (t: PlainTime): boolean => (lo !== null && compareTimes(t, lo) < 0) || (hi !== null && compareTimes(t, hi) > 0) || Boolean(props.isTimeDisabled?.(t, day));
  const nearest = (): number => nearestOption(options, time ?? (props.placeholderValue && withTime ? toPlainTime(props.placeholderValue as PlainDateTime) : null));
  const [active, setActive] = useState(nearest);
  // Another day can change the time or, on a boundary day, the options: the active option follows the value.
  const activeKey = `${step}/${loKey}/${hiKey}/${time ? timeOfDayMs(time) : ''}`;
  const [syncedKey, setSyncedKey] = useState(activeKey);
  if (syncedKey !== activeKey) {
    setSyncedKey(activeKey);
    setActive(nearest());
  }
  const controlRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  useActiveDescendant(withTime && !props.columns, controlRef, props.listId, active >= 0 ? `${props.listId}-${active}` : null);
  // Focus the selected day (else placeholderValue, else today) once the calendar is rendered.
  useLayoutEffect(() => {
    bodyRef.current?.querySelector<HTMLElement>('[data-salmon-focus]')?.focus({ preventScroll: true });
  }, []);

  const focus = props.defaultFocusedValue;
  const initialFocus = (focus !== undefined ? (valueOf(focus, 'day', props.zone) as PlainDate | null) : null) ?? selectedDay ?? dayOf(props.placeholderValue);
  const disabledOption = (i: number): boolean => Boolean(options[i] && timeOff(options[i]));

  const onTimeKey = (e: KeyboardEvent<HTMLDivElement>): void => {
    // Alt+Up closes the popup.
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const next = timeListKey(e.key, options.length, active, disabledOption);
    if (next === null) return;
    e.preventDefault();
    e.stopPropagation();
    if (next === 'select') {
      const t = options[active];
      if (t && !timeOff(t)) props.onTime(t, 'keyboard', true);
    } else if (next >= 0) setActive(next);
  };
  const { onHover } = props;
  const hoverTime = onHover && ((t: PlainTime | null): void => onHover(t && props.atTime(t)));
  return (
    <div ref={bodyRef} className="salmon-date-picker__body" data-presets={presets.length ? '' : undefined}>
      <PresetList
        aria-label={formatText(props.text.presets, {}, locale)}
        items={presets.map((preset) => ({ label: preset.label, selected: preset.value !== null && value !== null && compare(preset.value, value) === 0, disabled: preset.value === null || props.problemOf(preset.value) !== '' }))}
        onChoose={(i, source) => {
          const next = presets[i]?.value;
          if (next) props.onCommit(next, source, 'preset');
        }}
        onHover={onHover && ((i) => onHover(i === null ? null : (presets[i]?.value ?? null)))}
      />
      <Calendar
        {...(defined({
          disabled: false,
          value: selectedDay,
          focusedValue: props.focusedValue,
          defaultFocusedValue: initialFocus ?? undefined,
          onFocusedValueChange: props.onFocusedValueChange,
          view: props.view,
          defaultView: props.defaultView,
          onViewChange: props.onViewChange,
          onValueChange: (d: PlainDate | null, details: { source: 'pointer' | 'keyboard' | 'api' }) => d && props.onDate(d, details.source),
          granularity: withTime ? 'day' : granularity,
          min: dayOf(min) ?? undefined,
          max: dayOf(max) ?? undefined,
          isDateDisabled: props.isDateDisabled,
          renderDay: props.renderDay,
          renderCell: props.renderCell,
          ...headerProps(props),
          renderAction: props.renderAction,
          onHover: onHover && ((d: PlainDate | null) => onHover(d && props.onDay(d))),
          getDayProps: props.getDayProps,
          firstDayOfWeek: props.firstDayOfWeek,
          showWeekNumbers: props.showWeekNumbers,
          weekRule: props.weekRule,
          weekdayFormat: props.weekdayFormat,
          showTodayButton: showToday,
          footer: showToday && !withTime ? <PickerFooter /> : undefined,
          showOutsideDays: props.showOutsideDays,
          locale,
          calendar: props.calendar,
          timeZone: props.timeZone,
        }) as CalendarSingleProps)}
      />
      {props.columns ? (
        <div className="salmon-date-picker__time">
          <TimeColumns
            id={props.listId}
            aria-label={formatText(props.text.time, {}, locale)}
            locale={locale}
            granularity={granularity as 'hour' | 'minute' | 'second'}
            format={props.format}
            hourCycle={props.hourCycle}
            hourStep={props.hourStep}
            minuteStep={props.minuteStep}
            secondStep={props.secondStep}
            hideDisabledOptions={props.hideDisabledOptions}
            changeOnScroll={props.changeOnScroll}
            value={time}
            placeholderValue={props.placeholderValue && toPlainTime(props.placeholderValue as PlainDateTime)}
            isDisabled={timeOff}
            onChange={(t, source) => props.onTime(t, source, false)}
            onHover={hoverTime}
            onEnter={() => {
              if (!props.confirm) props.onClose('keyboard');
              else if (value && !props.problemOf(value)) props.onCommit(value, 'keyboard', 'apply');
            }}
          />
        </div>
      ) : withTime ? (
        <div className="salmon-date-picker__time" ref={controlRef} onKeyDownCapture={onTimeKey}>
          <TimeField
            {...(defined({
              ref: props.timeRef,
              className: 'salmon-date-picker__time-field',
              size: 'md',
              disabled: false,
              'aria-label': formatText(props.text.time, {}, locale),
              value: time,
              granularity: granularity as 'hour' | 'minute' | 'second',
              locale,
              hourCycle: props.hourCycle,
              readOnly: !selectedDay && !props.placeholderValue,
              onValueChange: (t: PlainTime | null) => {
                if (!t) return;
                props.onTime(t, 'keyboard', false);
                const i = nearestOption(options, t);
                if (i >= 0) setActive(i);
              },
            }) as TimeFieldProps)}
          />
          <TimeList
            id={props.listId}
            className="salmon-date-picker__time-list"
            options={options}
            selected={time}
            active={active}
            format={props.formatTime}
            isDisabled={props.isTimeDisabled && timeOff}
            aria-label={formatText(props.text.timeList, {}, locale)}
            onActiveChange={setActive}
            onSelect={(t, e) => props.onTime(t, sourceOf(e), true)}
            onHover={hoverTime}
          />
        </div>
      ) : null}
      {showToday && !withTime ? null : <PickerFooter />}
      <PickerActions
        renderAction={props.renderAction}
        now={now ? formatText(props.text.now, {}, locale) : undefined}
        nowDisabled={props.problemOf(now) !== ''}
        onNow={(source) => now && props.onCommit(now, source, 'now')}
        cancel={props.confirm ? formatText(props.text.cancel, {}, locale) : props.mode === 'modal' ? formatText(props.text.close, {}, locale) : undefined}
        onCancel={props.confirm ? props.onCancel : props.onClose}
        apply={props.confirm ? formatText(props.text.apply, {}, locale) : undefined}
        applyDisabled={value === null || props.problemOf(value) !== ''}
        onApply={(source) => value && props.onCommit(value, source, 'apply')}
      />
    </div>
  );
}

const msTime = (ms: number): PlainTime => {
  const s = Math.floor(ms / 1000);
  return plainTime(Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60);
};

/** The popup with its content: the lazy chunk's entry. */
export function DatePickerPopup(props: ContentProps & { readonly shell: Omit<PickerPopupProps, 'children'> }) {
  const { shell, ...rest } = props;
  return (
    <PickerPopup {...shell}>
      <DatePickerPopupContent {...rest} />
    </PickerPopup>
  );
}
