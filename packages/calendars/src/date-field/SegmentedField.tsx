'use client';

// The segmented date and time field behind DateField and TimeField:
// one APG spinbutton per segment inside a `role="group"`, literals
// `aria-hidden`. Segments are focusable spans (no contentEditable): Up /
// Down step and wrap, PageUp / PageDown step further, Home / End go to the
// limits, digits type with auto-advance, Backspace / Delete clear, Left /
// Right (mirrored in RTL) and the separator move, letters pick month names
// and the day period by prefix, and paste parses a whole value. While any
// segment is empty the value is null. The typed digit buffer lives in a ref.

import { useId, useLayoutEffect, useRef, useState, type ClipboardEvent, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react';
import { useDisabled } from '@salmonui/core/internal/config';
import {
  compare,
  dayPeriods,
  displayHour,
  fieldFormat,
  isInstant,
  isValidDate,
  isoDate,
  isoTime,
  localeDigits,
  monthNames,
  offsetAt,
  parseFieldText,
  plainDate,
  plainDateTime,
  plainTime,
  segmentLimits,
  segmentText,
  toEpoch,
  toPlainDateTime,
  toPlainTime,
  typeDigit,
  wallOf,
  type FieldFormat,
  type Granularity,
  type PlainDate,
  type PlainDateTime,
  type PlainTime,
  type SegmentSpec,
  type SegmentType,
  type SegmentValues,
  type WeekRule,
} from '@salmonui/core/internal/dates/index';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { isPeriod, parsePeriod, periodDate, periodFormat, periodSegments, periodStart, weeksIn, weekSettings, type PeriodGranularity } from '../internal/period.js';
import { formatText } from '../internal/text.js';
import { useHydrated } from '@salmonui/core/internal/hydrated';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import type { FieldBaseProps, FieldChangeDetails, FieldLocaleText } from './types.js';

export const FIELD_TEXT: FieldLocaleText = {
  yearPlaceholder: 'yyyy',
  quarterPlaceholder: '–',
  monthPlaceholder: 'mm',
  weekPlaceholder: '––',
  dayPlaceholder: 'dd',
  hourPlaceholder: '––',
  minutePlaceholder: '––',
  secondPlaceholder: '––',
  dayPeriodPlaceholder: 'AM',
  yearLabel: 'year',
  quarterLabel: 'quarter',
  monthLabel: 'month',
  weekLabel: 'week',
  dayLabel: 'day',
  hourLabel: 'hour',
  minuteLabel: 'minute',
  secondLabel: 'second',
  dayPeriodLabel: 'AM/PM',
  empty: 'Empty',
};

type Value = PlainDate | PlainDateTime | PlainTime;
type Edit = Extract<SegmentSpec, { style: string }>;

export interface SegmentedFieldProps extends FieldBaseProps {
  readonly kind: 'date' | 'time';
  readonly granularity: Granularity | PeriodGranularity;
  /** Week fields: how weeks are cut and numbered. */
  readonly firstDayOfWeek?: number | undefined;
  readonly weekRule?: WeekRule | undefined;
  readonly value?: unknown;
  readonly defaultValue?: unknown;
  readonly onValueChange?: (value: never, details: FieldChangeDetails) => void;
  readonly min?: unknown;
  readonly max?: unknown;
  readonly isDisabled?: ((value: never) => boolean) | undefined;
  readonly placeholderValue?: unknown;
  readonly className: string;
  /** Internal (`previewValue` of the pickers): shown instead of the segments, which keep their values. */
  readonly preview?: unknown;
  /** Internal (DatePicker with several dates): the last segment took its last digit, or a whole value was pasted. */
  readonly onComplete?: ((value: Value) => void) | undefined;
}

const TIME_TYPES = new Set<SegmentType>(['hour', 'minute', 'second', 'dayPeriod']);
const STEP: Partial<Record<SegmentType, number>> = { year: 10, month: 3, week: 4, day: 7, hour: 2, minute: 15, second: 15 };

/** Segment values of a value (12-hour hours as 1-12 plus the day period). */
function segsOf(v: Value | null, h12: boolean): SegmentValues {
  if (!v) return {};
  const o = v as Partial<PlainDateTime>;
  const s: SegmentValues = { year: o.year, month: o.month, day: o.day, minute: o.minute, second: o.second } as SegmentValues;
  if (o.hour !== undefined) {
    s.hour = displayHour(o.hour, h12);
    s.dayPeriod = +(o.hour >= 12);
  }
  return s;
}

const hour24 = (s: SegmentValues, h12: boolean): number | undefined => (s.hour === undefined ? undefined : h12 ? (s.hour % 12) + (s.dayPeriod ? 12 : 0) : s.hour);

/** The value of complete segments (null while any segment is empty or the date does not exist). */
function valueOf(s: SegmentValues, field: FieldFormat, kind: 'date' | 'time', g: Granularity): Value | null {
  for (const seg of field.segments) if (seg.type !== 'literal' && s[seg.type] === undefined) return null;
  const h = hour24(s, field.h12) ?? 0;
  const time = plainTime(h, s.minute ?? 0, g === 'second' ? (s.second ?? 0) : 0);
  if (kind === 'time') return time;
  const y = s.year ?? 2000;
  const m = g === 'year' ? 1 : (s.month ?? 1);
  const d = g === 'year' || g === 'month' ? 1 : (s.day ?? 1);
  if (!isValidDate(y, m, d)) return null;
  return TIME_TYPES.has(g as SegmentType) ? plainDateTime({ year: y, month: m, day: d }, time) : plainDate(y, m, d);
}

function isoOf(v: Value | null, kind: 'date' | 'time', g: Granularity | PeriodGranularity): string {
  if (!v) return '';
  const o = v as PlainDateTime;
  const t = kind === 'time' || TIME_TYPES.has(g as SegmentType) ? isoTime({ hour: o.hour, minute: o.minute, second: g === 'second' ? o.second : 0 }).slice(0, g === 'second' ? 8 : 5) : '';
  if (kind === 'time') return t;
  const date = isoDate(o).slice(0, g === 'year' ? 4 : g === 'month' ? 7 : 10);
  return t ? `${date}T${t}` : date;
}

/** Accessible name of a segment: the `localeText` one, else `Intl.DisplayNames`. */
export function segmentName(locale: string, localeText: Partial<FieldLocaleText> | undefined, t: SegmentType): string {
  const own = formatText(localeText?.[`${t}Label`] ?? FIELD_TEXT[`${t}Label`], undefined, locale);
  if (localeText?.[`${t}Label`] !== undefined || t === 'dayPeriod') return own;
  try {
    return new Intl.DisplayNames(locale, { type: 'dateTimeField' }).of(t === 'week' ? 'weekOfYear' : t) ?? own;
  } catch {
    return own;
  }
}

const pad = (n: number): string => String(Math.abs(n)).padStart(2, '0');

export function SegmentedField(props: SegmentedFieldProps) {
  const {
    kind,
    granularity,
    value: valueProp,
    defaultValue,
    onValueChange,
    min: minProp,
    max: maxProp,
    isDisabled,
    firstDayOfWeek,
    weekRule,
    placeholderValue,
    label,
    description,
    errorMessage,
    format,
    hourCycle,
    locale: ownLocale,
    timeZone,
    inputFormats,
    parse,
    strict = false,
    disabled: ownDisabled,
    readOnly = false,
    required = false,
    invalid: invalidProp = false,
    autoFocus,
    name,
    form,
    onFocus,
    onBlur,
    localeText: ownText,
    className,
    style,
    fullWidth,
    preview,
    onComplete,
    ref,
    ...rest
  } = props;
  const disabled = useDisabled(ownDisabled);
  const locale = useLocale(ownLocale) ?? 'en-US';
  const localeText = useLocaleText('dateField', ownText);
  const id = useId();
  const hydrated = useHydrated();
  const zoneReady = timeZone !== undefined || hydrated;
  // A week or quarter field edits a year and a week or quarter; its value is the first day of the period.
  const period = isPeriod(granularity) ? { g: granularity, w: weekSettings(locale, firstDayOfWeek, weekRule) } : null;
  const field = period ? periodFormat(period.g, format) : fieldFormat(locale, granularity as Granularity, { format, hourCycle, time: kind === 'time' });
  const toSegs = (v: Value | null): SegmentValues => (period && v ? periodSegments(v as PlainDate, period.g, period.w) : segsOf(v, field.h12));
  const toValue = (s: SegmentValues): Value | null => (period ? periodDate(s, period.g, period.w) : valueOf(s, field, kind, granularity as Granularity));
  const limits = (t: SegmentType, s: SegmentValues): readonly [number, number] => (period && t === 'week' && s.year !== undefined ? [1, weeksIn(s.year, period.w)] : segmentLimits(t, s, field.h12));
  const text = (key: keyof FieldLocaleText): string => formatText(localeText?.[key] ?? FIELD_TEXT[key], undefined, locale);
  const segName = (t: SegmentType): string => segmentName(locale, localeText, t);

  const normalize = (input: unknown): Value | null => {
    if (input === null || input === undefined || input === '' || (!zoneReady && isInstant(input))) return null;
    if (kind === 'time') return toPlainTime(input, timeZone);
    const dt = toPlainDateTime(input, timeZone);
    if (period) return dt && periodStart(dt, period.g, period.w.firstDay);
    return dt && valueOf(segsOf(dt, false), fieldFormat('en-US', granularity as Granularity, { hourCycle: 'h23' }), 'date', granularity as Granularity);
  };

  const [raw, setRaw] = useControllableState<unknown>(valueProp, () => defaultValue ?? null, undefined, 'field value');
  const value = normalize(raw);
  const valueIso = isoOf(value, kind, granularity);
  const min = normalize(minProp);
  const max = normalize(maxProp);

  // Typed segments and the value they were synced with; another clock or week numbering shows the value anew.
  const show = period ? `${period.g}/${period.w.firstDay}/${period.w.rule}` : field.h12;
  const [state, setState] = useState(() => ({ segs: toSegs(value), key: valueIso, valid: valueIso, show }));
  let segs = state.segs;
  if (state.key !== valueIso || state.show !== show) {
    segs = toSegs(value);
    setState({ segs, key: valueIso, valid: valueIso || state.valid, show });
  }

  const current = toValue(segs);
  const cmp = (a: Value, b: Value): number => (kind === 'time' ? compare({ year: 2000, month: 1, day: 1, ...(a as PlainTime) }, { year: 2000, month: 1, day: 1, ...(b as PlainTime) }) : compare(a as PlainDate, b as PlainDate));
  const outOfRange = (v: Value): boolean => (min !== null && cmp(v, min) < 0) || (max !== null && cmp(v, max) > 0);
  const rejected = (v: Value): boolean => outOfRange(v) || ((isDisabled as ((v: Value) => boolean) | undefined)?.(v) ?? false);
  const invalid = invalidProp || (current !== null && rejected(current));

  // `day`: the day before the entry began; each key clamps from it, so passing year 2 on the way to 2024 keeps February 29.
  const pending = useRef<{ type: SegmentType | ''; text: string; day?: number | undefined }>({ type: '', text: '' });
  const groupRef = useRef<HTMLDivElement | null>(null);
  const setRef = useMergedRef(ref, groupRef);

  const details = (source: FieldChangeDetails['source'], reason: FieldChangeDetails['reason'], v: Value | null): FieldChangeDetails => {
    const iso = isoOf(v, kind, granularity);
    if (v && timeZone && kind === 'date' && 'hour' in v) {
      const epoch = toEpoch(v as PlainDateTime, timeZone);
      if (epoch !== null) {
        const off = offsetAt(epoch, timeZone) ?? 0;
        return Object.freeze({ source, reason, iso: `${isoOf(wallOf(epoch, timeZone), kind, granularity)}${off < 0 ? '-' : '+'}${pad(Math.trunc(off / 60))}:${pad(off % 60)}`, epochMilliseconds: epoch });
      }
    }
    return Object.freeze({ source, reason, iso });
  };

  const commit = (next: SegmentValues, source: FieldChangeDetails['source'], reason: FieldChangeDetails['reason'], done = reason === 'paste'): void => {
    const v = toValue(next);
    const iso = isoOf(v, kind, granularity);
    setState({ segs: next, key: iso, valid: v && !rejected(v) ? iso : state.valid, show });
    if (iso !== state.key) {
      setRaw(v);
      (onValueChange as ((v: Value | null, d: FieldChangeDetails) => void) | undefined)?.(v, details(source, reason, v));
    }
    if (done && v) onComplete?.(v);
  };

  const editable = field.segments.filter((s): s is Edit => s.type !== 'literal');
  const focusSegment = (index: number): void => {
    const el = groupRef.current?.querySelectorAll<HTMLElement>('[role="spinbutton"]')[index];
    el?.focus();
  };
  // React focuses `autoFocus` form controls only, not the segment spans.
  useLayoutEffect(() => {
    if (autoFocus && !disabled) focusSegment(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Seed of an empty segment: `placeholderValue`, else now (in an event handler, never in render). */
  const seed = (t: SegmentType): number => {
    const p = placeholderValue === undefined ? null : kind === 'time' ? toPlainTime(placeholderValue, timeZone) : toPlainDateTime(placeholderValue, timeZone);
    const base = toSegs((p as Value | null) ?? (wallOf(Date.now(), timeZone) as Value | null));
    if (p === null && (t === 'minute' || t === 'second')) return 0;
    return base[t] ?? limits(t, segs)[0];
  };

  const onSegmentKey = (event: KeyboardEvent<HTMLElement>, spec: Edit, index: number): void => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const t = spec.type;
    const [lo, hi] = limits(t, segs);
    const set = (v: number | undefined, reason: FieldChangeDetails['reason'] = 'input', day = segs.day, done = false): void => {
      const next = { ...segs, [t]: v };
      // Keep the day valid when the month or year changes.
      // A year still being typed (`2`, `20`) does not cut week 53.
      if (t === 'year' && next.week !== undefined && (v ?? 0) > 999) next.week = Math.min(next.week, limits('week', next)[1]);
      if ((t === 'month' || t === 'year') && day !== undefined && next.month !== undefined) next.day = Math.min(day, segmentLimits('day', next, field.h12)[1]);
      commit(next, 'keyboard', reason, done);
    };
    const rtl = groupRef.current ? getComputedStyle(groupRef.current).direction === 'rtl' : false;
    const step = (d: number): void => {
      const cur = segs[t];
      if (cur === undefined) return set(Math.min(seed(t), hi));
      const span = hi - lo + 1;
      set(((((cur - lo + d) % span) + span) % span) + lo);
    };
    const key = event.key;
    let handled = true;
    if (key === 'ArrowLeft' || key === 'ArrowRight') {
      const dir = (key === 'ArrowRight') !== rtl ? 1 : -1;
      if (index + dir >= 0 && index + dir < editable.length) focusSegment(index + dir);
    } else if (readOnly || disabled) handled = key === 'ArrowUp' || key === 'ArrowDown';
    else if (key === 'ArrowUp') step(1);
    else if (key === 'ArrowDown') step(-1);
    else if (key === 'PageUp') step(STEP[t] ?? 1);
    else if (key === 'PageDown') step(-(STEP[t] ?? 1));
    else if (key === 'Home') set(lo);
    else if (key === 'End') set(hi);
    else if (key === 'Backspace' || key === 'Delete') {
      const p = pending.current;
      if (p.type === t && /^\d{2,}$/.test(p.text)) {
        p.text = p.text.slice(0, -1);
        const n = Number(p.text);
        set(n < lo ? undefined : n, 'clear', p.day);
      } else {
        pending.current = { type: '', text: '' };
        set(undefined, 'clear');
      }
    } else {
      const digit = localeDigits(locale).get(key);
      if (digit !== undefined && t !== 'dayPeriod') {
        // Letters of a month name do not continue as digits.
        const going = pending.current.type === t && /^\d+$/.test(pending.current.text);
        const p = going ? pending.current.text : '';
        const day = going ? pending.current.day : segs.day;
        const width = t === 'year' ? 4 : t === 'quarter' ? 1 : 2;
        const r = typeDigit(p, digit, hi, width);
        // A digit no quarter has.
        if (r.value > hi) return event.preventDefault();
        pending.current = { type: t, text: r.text, day };
        if (r.done) pending.current = { type: '', text: '' };
        // `00` is no month, day or year; on a 12-hour clock it is hour 12.
        set(r.value < lo && !(r.done && t === 'hour') ? undefined : r.value, 'input', day, r.done && index + 1 === editable.length);
        if (r.done && r.value >= lo && index + 1 < editable.length) focusSegment(index + 1);
      } else if (key.length === 1 && /\p{L}/u.test(key) && (t === 'dayPeriod' || t === 'month')) {
        const k = key.toLocaleLowerCase(locale);
        if (t === 'dayPeriod') {
          const [am, pm] = dayPeriods(locale).map((x) => x.toLocaleLowerCase(locale));
          if (k === 'a' || am?.startsWith(k)) set(0);
          else if (k === 'p' || pm?.startsWith(k)) set(1);
        } else {
          const going = pending.current.type === t && pending.current.text !== '';
          const day = going ? pending.current.day : segs.day;
          const p = (going ? pending.current.text : '') + k;
          const names = monthNames(locale, 'long').map((x) => x.toLocaleLowerCase(locale));
          let i = names.findIndex((n) => n.startsWith(p));
          pending.current = { type: t, text: i >= 0 ? p : k, day };
          if (i < 0) i = names.findIndex((n) => n.startsWith(k));
          if (i >= 0) set(i + 1, 'input', day);
        }
      } else if (key.length === 1 && index + 1 < editable.length) {
        // The separator after this segment (or any common one) moves on.
        const after = field.segments[field.segments.indexOf(spec) + 1];
        const sep = after?.type === 'literal' ? after.text.trim() : '';
        if ((sep && sep.includes(key)) || '/-.:, '.includes(key)) focusSegment(index + 1);
        else handled = false;
      } else handled = false;
    }
    if (handled && key !== 'Tab') event.preventDefault();
  };

  const onPaste = (event: ClipboardEvent<HTMLDivElement>): void => {
    if (readOnly || disabled) return;
    event.preventDefault();
    const pasted = event.clipboardData.getData('text');
    if (period) {
      // `2026-W12` / `2026-Q1`, else any date of the period in the formats of a date field.
      const own = parsePeriod(pasted, period.g, period.w);
      const day = own ? null : parseFieldText(pasted, { locale, field: fieldFormat(locale, 'day'), inputFormats, parse });
      const d = own ?? (day && periodStart(plainDate(day.year as number, day.month as number, day.day as number), period.g, period.w.firstDay));
      if (d) commit(toSegs(d), 'keyboard', 'paste');
      return;
    }
    const parsed = parseFieldText(pasted, { locale, field, inputFormats, parse });
    if (!parsed) return;
    const next: SegmentValues = { ...parsed };
    if (parsed.hour !== undefined) {
      next.hour = displayHour(parsed.hour, field.h12);
      next.dayPeriod = +(parsed.hour >= 12);
    }
    commit(next, 'keyboard', 'paste');
  };

  // Group focus and blur fire once; `strict` applies on blur.
  const onGroupBlur = (event: FocusEvent<HTMLDivElement>): void => {
    if (groupRef.current?.contains(event.relatedTarget as Node | null)) return;
    pending.current = { type: '', text: '' };
    onBlur?.(event);
    if (!strict || readOnly || disabled) return;
    const valid = state.valid;
    if (current && outOfRange(current)) {
      const bound = min !== null && cmp(current, min) < 0 ? min : (max as Value);
      return commit(toSegs(bound), 'api', 'blur');
    }
    const complete = editable.every((s) => segs[s.type] !== undefined);
    const bad = (complete && !current) || (current && rejected(current)) || (!complete && editable.some((s) => segs[s.type] !== undefined));
    if (bad) {
      // A year value is `YYYY`, which is no ISO date.
      const back = normalize(valid && granularity === 'year' ? `${valid}-01-01` : valid || null);
      commit(toSegs(back), 'api', 'blur');
    }
  };

  const labelId = `${id}l`;
  const descId = `${id}d`;
  const errId = `${id}e`;
  const ariaDescribedBy = [description ? descId : '', invalid && errorMessage ? errId : '', rest['aria-describedby'] ?? ''].filter(Boolean).join(' ') || undefined;
  const deferred = !zoneReady && isInstant(raw);
  const previewed = normalize(preview);
  const previewSegs = previewed && toSegs(previewed);
  let editIndex = -1;
  const parts: ReactNode[] = field.segments.map((spec, i) => {
    if (spec.type === 'literal') {
      return (
        <span key={i} className="salmon-date-field__literal" aria-hidden="true">
          {spec.text}
        </span>
      );
    }
    const index = ++editIndex;
    const t = spec.type;
    const v = segs[t];
    const [lo, hi] = limits(t, segs);
    const shown = v === undefined ? '' : segmentText(locale, spec, segs, field.h12);
    const numeric = t !== 'dayPeriod' && !(t === 'month' && (spec.style === 'short' || spec.style === 'long' || spec.style === 'narrow'));
    return (
      <span
        key={i}
        role="spinbutton"
        className="salmon-date-field__segment"
        data-type={t}
        data-placeholder={v === undefined || previewSegs !== null || undefined}
        tabIndex={disabled ? -1 : 0}
        inputMode={numeric ? 'numeric' : undefined}
        aria-label={segName(t)}
        aria-valuenow={v}
        aria-valuemin={lo}
        aria-valuemax={hi}
        aria-valuetext={v === undefined ? text('empty') : shown}
        aria-disabled={disabled || undefined}
        aria-readonly={readOnly || undefined}
        aria-invalid={invalid || undefined}
        aria-required={required || undefined}
        onKeyDown={(e) => onSegmentKey(e, spec, index)}
        onFocus={() => {
          if (pending.current.type !== t) pending.current = { type: '', text: '' };
        }}
      >
        {previewSegs ? segmentText(locale, spec, previewSegs, field.h12) : deferred ? '' : v === undefined ? text(`${t}Placeholder`) : shown}
      </span>
    );
  });

  return (
    <div className={className} style={style} data-full-width={fullWidth ? '' : undefined} data-disabled={disabled || undefined} data-invalid={invalid || undefined} data-readonly={readOnly || undefined}>
      {label ? (
        <span id={labelId} className="salmon-date-field__label">
          {label}
        </span>
      ) : null}
      <div
        {...rest}
        ref={setRef}
        role="group"
        className="salmon-date-field__group"
        aria-labelledby={label ? [labelId, rest['aria-labelledby']].filter(Boolean).join(' ') : rest['aria-labelledby']}
        aria-describedby={ariaDescribedBy}
        aria-invalid={invalid || undefined}
        aria-disabled={disabled || undefined}
        data-salmon-deferred={deferred || undefined}
        onPaste={onPaste}
        onFocus={(e) => {
          if (!groupRef.current?.contains(e.relatedTarget as Node | null)) onFocus?.(e);
        }}
        onBlur={onGroupBlur}
      >
        {parts}
      </div>
      {description ? (
        <span id={descId} className="salmon-date-field__description">
          {description}
        </span>
      ) : null}
      {invalid && errorMessage ? (
        <span id={errId} className="salmon-date-field__error">
          {errorMessage}
        </span>
      ) : null}
      {name ? <input className="salmon-date-field__input" name={name} form={form} value={isoOf(current, kind, granularity)} required={required} disabled={disabled} readOnly tabIndex={-1} aria-hidden="true" /> : null}
    </div>
  );
}

