// The time columns of the pickers: the options of the hour, minute, second
// and day period lists, and the time a choice in one of them makes. No React,
// no DOM.

import { displayHour, fieldFormat, plainTime, type DateFormat, type HourCycle, type PlainTime, type PlainTimeLike } from '@salmonui/core/internal/dates/index';

export type TimeUnit = 'hour' | 'minute' | 'second' | 'dayPeriod';
export type TimeGranularity = 'hour' | 'minute' | 'second';

/** Column props shared by the pickers with a time part. */
export interface TimeColumnsOptions {
  /** Hours between the options of the hour column. Default 1. */
  readonly hourStep?: number | undefined;
  /** Minutes between the options of the minute column. Default 1. */
  readonly minuteStep?: number | undefined;
  /** Seconds between the options of the second column. Default 1. */
  readonly secondStep?: number | undefined;
  /** Leaves disabled options out of the columns. Default `false`. */
  readonly hideDisabledOptions?: boolean | undefined;
  /** Scrolling a column chooses the option that stops at its top. Default `false`. */
  readonly changeOnScroll?: boolean | undefined;
}

export interface TimeColumnsModel {
  readonly h12: boolean;
  /** The columns in the order of the locale. */
  readonly units: readonly TimeUnit[];
  readonly hours: readonly number[];
  readonly minutes: readonly number[];
  readonly seconds: readonly number[];
}

export interface TimeColumnsConfig extends TimeColumnsOptions {
  readonly locale: string;
  readonly granularity: TimeGranularity;
  readonly format?: DateFormat | undefined;
  readonly hourCycle?: HourCycle | undefined;
}

const every = (step: number | undefined, count: number): number[] => {
  const s = step !== undefined && Number.isFinite(step) && step >= 1 ? Math.floor(step) : 1;
  return Array.from({ length: Math.ceil(count / s) }, (_, i) => i * s);
};

export function timeColumns(c: TimeColumnsConfig): TimeColumnsModel {
  const field = fieldFormat(c.locale, c.granularity, { format: c.format, hourCycle: c.hourCycle, time: true });
  return {
    h12: field.h12,
    units: field.segments.flatMap((s) => (s.type === 'literal' ? [] : [s.type as TimeUnit])),
    hours: every(c.hourStep, 24),
    minutes: c.granularity === 'hour' ? [0] : every(c.minuteStep, 60),
    seconds: c.granularity === 'second' ? every(c.secondStep, 60) : [0],
  };
}

type Off = (t: PlainTime) => boolean;

/** The first enabled time of an hour (and minute), keeping the wanted minute and second when it can; `null` when all are disabled. */
function firstIn(m: TimeColumnsModel, off: Off, hour: number, want: PlainTimeLike | null, minute?: number): PlainTime | null {
  const order = (all: readonly number[], first: number | undefined): readonly number[] => (first === undefined ? all : [first, ...all]);
  for (const mi of minute === undefined ? order(m.minutes, want?.minute) : [minute]) {
    for (const s of order(m.seconds, want?.second)) {
      const t = plainTime(hour, mi, s);
      if (!off(t)) return t;
    }
  }
  return null;
}

/** The time that choosing `option` in the column of `unit` makes; `null` when it is disabled. */
export function chooseTime(m: TimeColumnsModel, off: Off, value: PlainTimeLike | null, unit: TimeUnit, option: number): PlainTime | null {
  if (unit === 'hour') return firstIn(m, off, option, value);
  if (unit === 'dayPeriod') {
    const same = value ? (value.hour % 12) + option * 12 : null;
    for (const h of same === null ? m.hours : [same, ...m.hours]) {
      const t = h >= 12 === (option === 1) ? firstIn(m, off, h, value) : null;
      if (t) return t;
    }
    return null;
  }
  // Without a value the minute goes on the first hour that has it.
  for (const h of value ? [value.hour] : m.hours) {
    const t = unit === 'minute' ? firstIn(m, off, h, value, option) : value ? plainTime(h, value.minute, option) : firstSecond(m, off, h, option);
    if (t && !off(t)) return t;
  }
  return null;
}

function firstSecond(m: TimeColumnsModel, off: Off, hour: number, second: number): PlainTime | null {
  for (const mi of m.minutes) {
    const t = plainTime(hour, mi, second);
    if (!off(t)) return t;
  }
  return null;
}

/** The options of a column: a 12-hour hour column has the hours of the chosen half of the day. */
export function columnOptions(m: TimeColumnsModel, value: PlainTimeLike | null, unit: TimeUnit): readonly number[] {
  if (unit === 'dayPeriod') return [0, 1];
  if (unit === 'minute') return m.minutes;
  if (unit === 'second') return m.seconds;
  const pm = value !== null && value.hour >= 12;
  return m.h12 ? m.hours.filter((h) => h >= 12 === pm) : m.hours;
}

/** The option of a value in a column (its own number, also when a step leaves it out). */
export const optionOf = (value: PlainTimeLike | null, unit: TimeUnit): number | null => (value === null ? null : unit === 'dayPeriod' ? +(value.hour >= 12) : unit === 'second' ? (value.second ?? 0) : value[unit]);

/** The number an option shows. */
export const shownNumber = (m: TimeColumnsModel, unit: TimeUnit, option: number): number => (unit === 'hour' ? displayHour(option, m.h12) : option);
