'use client';

// DateRangePicker popup (lazy chunk):
// presets, the RangeCalendar, the time columns, the summary and Apply / Cancel.
// Loaded when idle after mount (DateRangePicker.tsx).

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { getRangeDays, compare, plainDateTime, plainTime, toPlainDate, type DateRange, type PlainDate, type PlainTime } from '@salmonui/core/internal/dates/index';
import { RangeCalendar, type RangeCalendarProps } from '../calendar.js';
import { defined, formatText, type ChangeSource } from '../internal/picker.js';
import { PickerActions, PickerFooter, PickerPopup, type PickerPopupProps } from '../internal/picker-popup.js';
import { PresetList } from '../internal/PresetList.js';
import { headerProps, TIME_GRANULARITIES } from '../internal/picker-values.js';
import { TimeColumns } from '../internal/TimeColumns.js';
import type { TimeGranularity } from '../internal/time-columns.js';
import { fullRange, isRange, rangeOf, sameRange, type DateRangeAllowEmpty, type DateRangePickerLocaleText, type DateRangePickerProps, type Granularity } from './DateRangePicker.js';

type ContentProps = RangePopupProps;

interface RangePopupProps extends Omit<DateRangePickerProps<DateRangeAllowEmpty>, 'value' | 'min' | 'max' | 'ref' | 'localeText' | 'defaultValue'> {
  readonly mode: 'popover' | 'modal';
  readonly granularity: Granularity;
  /** An end allowed empty (`allowEmpty`) may be `null`. */
  readonly value: DateRange<PlainDate | null> | null;
  readonly min: PlainDate | null;
  readonly max: PlainDate | null;
  readonly zone: string | null;
  readonly firstDay: number;
  /** The disabled end when only one is, with its date. */
  readonly locked: { readonly side: 'start' | 'end'; readonly date: PlainDate | null } | null;
  /** The date of the other end. */
  readonly movable: PlainDate | null;
  readonly text: DateRangePickerLocaleText;
  readonly rangeLabel: (r: DateRange) => string;
  /** An open-ended range: its one end and the en dash on the empty side. */
  readonly openLabel: (r: DateRange<PlainDate | null>) => string;
  /** The field the popup opened from: the end one-click choices fill when both may stay empty. */
  readonly side: 'start' | 'end';
  /** The ends under the pointer (`previewValue`); a `null` one shows its value. */
  readonly onHover?: ((range: DateRange<PlainDate | null> | null) => void) | undefined;
  onCommit(range: DateRange<PlainDate | null>, source: ChangeSource, reason: 'calendar' | 'preset' | 'apply'): void;
  /** `confirm={false}`: the open-ended range a single click chose, committed when the popup closes. */
  onPending(range: DateRange<PlainDate | null>): void;
  onCancel(source: ChangeSource): void;
}

/** Popup body, mounted only while open: preset functions and "today" are evaluated here, never during a server render. */
function RangePopupContent(props: RangePopupProps) {
  const { granularity, min, max } = props;
  const locale = props.locale ?? 'en-US';
  const timed = TIME_GRANULARITIES.has(granularity);
  const confirm = props.confirm ?? timed;
  const order = props.order !== false;
  const { locked } = props;
  const [presets, setPresets] = useState<readonly { label: ReactNode; range: DateRange | null }[]>([]);
  // With `allowEmpty`, the first click alone is an open-ended range; the second one makes it full.
  const [draft, setDraft] = useState<DateRange<PlainDate | null> | null>(props.value);
  // The times of the two ends, kept apart so that they can be set before the dates.
  const [times, setTimes] = useState<{ start: PlainTime; end: PlainTime }>(() => {
    const of = (d: PlainDate | null | undefined, fallback: PlainTime): PlainTime => {
      if (!d) return fallback;
      const { hour = 0, minute = 0, second = 0 } = d as PlainDate & Partial<PlainTime>;
      return plainTime(hour, minute, second);
    };
    const last = plainTime(23, granularity === 'hour' ? 0 : 59, granularity === 'second' ? 59 : 0);
    return { start: of(props.value?.start ?? (locked?.side === 'start' ? locked.date : null), plainTime(0, 0)), end: of(props.value?.end ?? (locked?.side === 'end' ? locked.date : null), last) };
  });
  // The day of the last one-click choice beside an empty disabled end.
  const picked = useRef<PlainDate | null>(null);
  const full = fullRange(draft);
  const presetsRef = useRef<HTMLDivElement | null>(null);
  const calendarRef = useRef<HTMLDivElement | null>(null);
  const timesRef = useRef<HTMLDivElement | null>(null);
  const actionsRef = useRef<HTMLDivElement | null>(null);
  const timeId = useId();
  const day = (d: PlainDate): PlainDate => toPlainDate(d) as PlainDate;
  const at = (d: PlainDate, side: 'start' | 'end'): PlainDate => (timed ? plainDateTime(d, times[side]) : d);
  const movableSide = locked?.side === 'start' ? 'end' : 'start';
  useLayoutEffect(() => {
    setPresets(
      (props.presets ?? []).map((p) => {
        let range = rangeOf(typeof p.value === 'function' ? p.value() : p.value, granularity, props.zone, undefined, order, props.firstDay) as DateRange<PlainDate> | null;
        // Only the end that is not disabled takes the preset.
        if (range && locked) {
          const next = { start: range.start as PlainDate | null, end: range.end as PlainDate | null, [locked.side]: locked.date };
          range = isRange(next.start, next.end, props.allowEmpty ?? [false, false], order) ? (next as DateRange) : null;
        }
        return { label: p.label, range };
      }),
    );
    // Evaluated once per open.
  }, []);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    bodyRef.current?.querySelector<HTMLElement>('[data-salmon-focus]')?.focus({ preventScroll: true });
  }, []);

  const report = (next: DateRange<PlainDate | null>, source: ChangeSource): void => {
    setDraft(next);
    if (confirm) return;
    // With time columns the popup stays open for them: committed when it closes.
    if (timed) props.onPending(next);
    else props.onCommit(next, source, 'calendar');
  };
  const emptyAllowed = props.allowEmpty ?? [false, false];
  const [emptyStart, emptyEnd] = emptyAllowed;
  const halfSide = locked ? null : emptyStart && emptyEnd ? props.side : emptyEnd ? 'start' : emptyStart ? 'end' : null;
  // A disabled end without a date: one day makes the open-ended range, when that end may stay empty.
  const emptyLock = locked !== null && locked.date === null;
  const lockEmptyOk = emptyLock && emptyAllowed[locked.side === 'start' ? 0 : 1];
  const half = (date: PlainDate, side: 'start' | 'end'): DateRange<PlainDate | null> => (side === 'start' ? { start: at(date, side), end: null } : { start: null, end: at(date, side) });
  // `rangeOverDisabled`, `minDays` and `maxDays` are applied by RangeCalendar before it reports a range.
  const chooseRange = (range: DateRange, source: ChangeSource): void => {
    if (emptyLock) {
      // The second click of the calendar: it is the newly chosen day.
      if (lockEmptyOk && picked.current) {
        const date = compare(range.start, picked.current) === 0 ? range.end : range.start;
        picked.current = date;
        report(half(date, movableSide), source);
      }
      return;
    }
    const next = { start: locked?.side === 'start' ? (locked.date as PlainDate) : at(range.start, 'start'), end: locked?.side === 'end' ? (locked.date as PlainDate) : at(range.end, 'end') };
    props.onRangeSelect?.(next);
    report(next, source);
  };
  const chooseStart = (date: PlainDate, source: ChangeSource): void => {
    if (lockEmptyOk) {
      picked.current = date;
      report(half(date, movableSide), source);
      return;
    }
    if (!halfSide) return;
    const next = half(date, halfSide);
    setDraft(next);
    if (!confirm) props.onPending(next);
  };
  const { onHover } = props;
  /** The first day fills one end, the second one both; a disabled end stays. */
  const hoverDay = (d: PlainDate | null, anchor: PlainDate | null): void => {
    if (!d) onHover?.(null);
    else if (locked) onHover?.(half(d, movableSide));
    else if (!anchor) onHover?.(half(d, halfSide ?? 'start'));
    else onHover?.(compare(d, anchor) < 0 ? { start: at(d, 'start'), end: at(anchor, 'end') } : { start: at(anchor, 'start'), end: at(d, 'end') });
  };
  const choosePreset = (range: DateRange | null, source: ChangeSource): void => {
    if (!range) return;
    setDraft(range);
    props.onRangeSelect?.(range);
    props.onCommit(range, source, 'preset');
  };
  const chooseTimeOf = (end: 'start' | 'end', t: PlainTime): void => {
    setTimes((now) => ({ ...now, [end]: t }));
    const d = draft?.[end];
    if (!draft || !d) return;
    const next = { ...draft, [end]: plainDateTime(d, t) };
    setDraft(next);
    if (!confirm) props.onPending(next);
  };
  const timeOff = (t: PlainTime, date: PlainDate | null, end: 'start' | 'end'): boolean => {
    if (!date) return false;
    const value = plainDateTime(date, t);
    return (min !== null && compare(value, min) < 0) || (max !== null && compare(value, max) > 0) || Boolean(props.isTimeDisabled?.(t, day(date), end));
  };
  const endOff = (d: PlainDate | null, end: 'start' | 'end'): boolean => {
    if (!d || locked?.side === end) return false;
    if (props.isDateDisabled?.(d)) return true;
    const { hour = 0, minute = 0, second = 0 } = d as PlainDate & Partial<PlainTime>;
    return timed && timeOff(plainTime(hour, minute, second), d, end);
  };
  const reversed = full !== null && compare(full.start, full.end) > 0;
  const applicable = draft !== null && isRange(draft.start, draft.end, emptyAllowed, false) && !(order && locked && reversed) && !endOff(draft.start, 'start') && !endOff(draft.end, 'end');
  const apply = (source: ChangeSource): void => {
    if (!draft || !applicable) return;
    const next = order && !locked && full && reversed ? { start: full.end, end: full.start } : draft;
    props.onCommit(next, source, 'apply');
  };
  const sorted = full ? (reversed ? { start: day(full.end), end: day(full.start) } : { start: day(full.start), end: day(full.end) }) : null;
  const focused = locked ? (props.movable ?? locked.date) : (draft?.start ?? draft?.end);
  // Alt+Left / Alt+Right move between the popup regions.
  const onRegionKey = (e: KeyboardEvent<HTMLDivElement>): void => {
    if (!e.altKey || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    const regions = [presetsRef.current, calendarRef.current, timesRef.current, actionsRef.current].filter((r): r is HTMLDivElement => r !== null);
    const doc = e.currentTarget.ownerDocument;
    const current = regions.findIndex((r) => r.contains(doc.activeElement));
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const dir = (e.key === 'ArrowRight') !== rtl ? 1 : -1;
    const next = regions[(current + dir + regions.length) % regions.length];
    e.preventDefault();
    e.stopPropagation();
    const target = next === calendarRef.current ? next?.querySelector<HTMLElement>('[data-salmon-focus]') : next === presetsRef.current ? next : next?.querySelector<HTMLElement>('[role="listbox"], button:not([disabled])');
    target?.focus();
  };
  const days = full ? getRangeDays(full) : 0;
  return (
    <div ref={bodyRef} className="salmon-date-range-picker__body" onKeyDownCapture={onRegionKey}>
      <PresetList
        ref={presetsRef}
        className="salmon-date-range-picker__presets"
        optionClassName="salmon-date-range-picker__preset"
        aria-label={formatText(props.text.presets, {}, locale)}
        items={presets.map((p) => ({ label: p.label, selected: p.range !== null && draft !== null && sameRange(p.range, draft), disabled: p.range === null }))}
        onChoose={(i, source) => choosePreset(presets[i]?.range ?? null, source)}
        onHover={onHover && ((i) => onHover(i === null ? null : (presets[i]?.range ?? null)))}
      />
      <div className="salmon-date-range-picker__main">
        <div className="salmon-date-range-picker__panel">
        <div ref={calendarRef} className="salmon-date-range-picker__calendars" data-months={(props.visibleMonths ?? (timed ? 1 : 2)) === 1 ? '1' : undefined}>
          <RangeCalendar
            {...(defined({
              disabled: false,
              // A disabled end without a date leaves the calendar empty: each choice is one day.
              value: emptyLock ? null : sorted,
              fixedEnd: locked?.date ? { side: locked.side, date: day(locked.date) } : undefined,
              onValueChange: (r: DateRange | null, details: { source: 'pointer' | 'keyboard' | 'api' }) => r && chooseRange(r, details.source),
              onRangeStart: chooseStart,
              onHover: onHover && hoverDay,
              ...headerProps(props),
              renderAction: props.renderAction,
              firstIsEnd: halfSide === 'end' || (emptyLock && movableSide === 'end'),
              visibleMonths: props.visibleMonths ?? (timed ? 1 : 2),
              granularity: timed ? 'day' : granularity,
              defaultFocusedValue: focused ? day(focused) : undefined,
              min: min ? day(min) : undefined,
              max: max ? day(max) : undefined,
              minDays: granularity === 'day' ? props.minDays : undefined,
              maxDays: granularity === 'day' ? props.maxDays : undefined,
              rangeOverDisabled: props.rangeOverDisabled,
              isDateDisabled: props.isDateDisabled,
              renderDay: props.renderDay,
              renderCell: props.renderCell,
              getDayProps: props.getDayProps,
              firstDayOfWeek: props.firstDayOfWeek,
              showWeekNumbers: props.showWeekNumbers,
              weekRule: props.weekRule,
              weekdayFormat: props.weekdayFormat,
              showTodayButton: props.showTodayButton,
              footer: props.showTodayButton && !timed ? <PickerFooter /> : undefined,
              showOutsideDays: props.showOutsideDays,
              view: props.view,
              defaultView: props.defaultView,
              onViewChange: props.onViewChange,
              onFocusedValueChange: props.onFocusedValueChange,
              locale,
              calendar: props.calendar,
              timeZone: props.timeZone,
            }) as RangeCalendarProps)}
          />
        </div>
        {timed ? (
          <div ref={timesRef} className="salmon-date-range-picker__times">
            {(['start', 'end'] as const).map((end) => {
              const title = formatText(end === 'start' ? props.text.startTime : props.text.endTime, {}, locale);
              const date = draft?.[end] ?? null;
              return (
                <div key={end} className="salmon-date-range-picker__time">
                  <div className="salmon-date-range-picker__time-title">{title}</div>
                  <TimeColumns
                    id={`${timeId}${end}`}
                    aria-label={title}
                    locale={locale}
                    granularity={granularity as TimeGranularity}
                    format={props.format}
                    hourCycle={props.hourCycle}
                    hourStep={props.hourStep}
                    minuteStep={props.minuteStep}
                    secondStep={props.secondStep}
                    hideDisabledOptions={props.hideDisabledOptions}
                    changeOnScroll={props.changeOnScroll}
                    value={times[end]}
                    isDisabled={(t) => locked?.side === end || timeOff(t, date, end)}
                    onChange={(t) => chooseTimeOf(end, t)}
                    onHover={onHover && ((t) => onHover(t && date ? { start: null, end: null, [end]: plainDateTime(date, t) } : null))}
                    onEnter={() => apply('keyboard')}
                  />
                </div>
              );
            })}
          </div>
        ) : null}
        </div>
        {props.showTodayButton && !timed ? null : <PickerFooter />}
        <div className="salmon-date-range-picker__footer">
          <div className="salmon-date-range-picker__summary" aria-live="polite">
            {full ? (
              <>
                <span className="salmon-date-range-picker__summary-range">{props.rangeLabel(full)}</span>
                {granularity === 'day' ? <span className="salmon-date-range-picker__summary-days">{formatText(props.text.selectedDays, { count: days }, locale)}</span> : null}
              </>
            ) : draft ? (
              <span className="salmon-date-range-picker__summary-range">{props.openLabel(draft)}</span>
            ) : (
              formatText(props.text.noRange, {}, locale)
            )}
          </div>
          <PickerActions
            ref={actionsRef}
            renderAction={props.renderAction}
            cancel={confirm || props.mode === 'modal' ? formatText(props.text.cancel, {}, locale) : undefined}
            onCancel={props.onCancel}
            apply={confirm ? formatText(props.text.apply, {}, locale) : undefined}
            applyDisabled={!applicable}
            onApply={apply}
          />
        </div>
      </div>
    </div>
  );
}

/** The popup with its content: the lazy chunk's entry. */
export function DateRangePickerPopup(props: ContentProps & { readonly shell: Omit<PickerPopupProps, 'children'> }) {
  const { shell, ...rest } = props;
  return (
    <PickerPopup {...shell}>
      <RangePopupContent {...rest} />
    </PickerPopup>
  );
}
