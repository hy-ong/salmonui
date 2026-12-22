// Weeks and quarters of the date fields and pickers: the first day of the
// period is the value, and the field edits it as a week-numbering year and a
// week (`2026-W12`) or a year and a quarter (`2026-Q1`). No React, no DOM.

import {
  fromDays,
  localeFirstDay,
  localeWeekRule,
  plainDate,
  toDays,
  toPlainDate,
  weekOfYear,
  weekOneStart,
  weekStart,
  type FieldFormat,
  type PlainDate,
  type PlainDateLike,
  type SegmentSpec,
  type SegmentValues,
  type WeekRule,
} from '@salmonui/core/internal/dates/index';

export type PeriodGranularity = 'week' | 'quarter';
export const isPeriod = (g: string): g is PeriodGranularity => g === 'week' || g === 'quarter';

/** How weeks are cut and numbered. */
export interface WeekSettings {
  /** 0 Sunday ... 6 Saturday. */
  readonly firstDay: number;
  readonly rule: WeekRule;
}

/** The week settings of the props, else of the locale (as Calendar resolves them). */
export const weekSettings = (locale: string, firstDayOfWeek: number | undefined, weekRule: WeekRule | undefined): WeekSettings => ({
  firstDay: Number.isInteger(firstDayOfWeek) && firstDayOfWeek! >= 0 && firstDayOfWeek! <= 6 ? firstDayOfWeek! : localeFirstDay(locale),
  rule: weekRule ?? localeWeekRule(locale),
});

/** First day of the week or quarter that holds `d`. */
export const periodStart = (d: PlainDateLike, g: PeriodGranularity, firstDay: number): PlainDate => (g === 'week' ? fromDays(weekStart(toDays(d), firstDay)) : plainDate(d.year, Math.floor((d.month - 1) / 3) * 3 + 1, 1));

/** Weeks of a week-numbering year (52 or 53). */
export const weeksIn = (year: number, w: WeekSettings): number => (weekOneStart(year + 1, w.firstDay, w.rule) - weekOneStart(year, w.firstDay, w.rule)) / 7;

/** The field segments of a date: the week-numbering year and week, or the year and quarter. */
export function periodSegments(d: PlainDateLike, g: PeriodGranularity, w: WeekSettings): SegmentValues {
  if (g === 'week') return weekOfYear(toDays(d), w.firstDay, w.rule);
  return { year: d.year, quarter: Math.floor((d.month - 1) / 3) + 1 };
}

/** The first day of a week or quarter from its segments; `null` while one is empty or the year has no such week. */
export function periodDate(s: SegmentValues, g: PeriodGranularity, w: WeekSettings): PlainDate | null {
  const n = g === 'week' ? s.week : s.quarter;
  if (s.year === undefined || n === undefined || n < 1 || n > (g === 'week' ? weeksIn(s.year, w) : 4)) return null;
  return g === 'week' ? fromDays(weekOneStart(s.year, w.firstDay, w.rule) + (n - 1) * 7) : plainDate(s.year, n * 3 - 2, 1);
}

/** `2026-W12` or `2026-Q1`. */
export function periodText(d: PlainDateLike, g: PeriodGranularity, w: WeekSettings): string {
  const s = periodSegments(d, g, w);
  return `${String(s.year).padStart(4, '0')}-${g === 'week' ? `W${String(s.week).padStart(2, '0')}` : `Q${s.quarter}`}`;
}

/** `2026-W12`, `2026 W12`, `2026-Q1`, or an ISO date inside the period. */
export function parsePeriod(text: string, g: PeriodGranularity, w: WeekSettings): PlainDate | null {
  const m = /^(\d{4})[-\s]?([wq])(\d{1,2})$/i.exec(text.trim());
  if (m) return (m[2] as string).toLowerCase() === g[0] ? periodDate({ year: Number(m[1]), [g]: Number(m[3]) }, g, w) : null;
  const d = toPlainDate(text.trim());
  return d && periodStart(d, g, w.firstDay);
}

/**
 * Segments of a week or quarter field: a pattern of `yyyy`, `w` / `ww` and
 * `Q` with quoted literals, else `yyyy-'W'ww` or `yyyy-'Q'Q`. A pattern
 * without both fields gives the default.
 */
export function periodFormat(g: PeriodGranularity, format: unknown): FieldFormat {
  const read = (pattern: string): SegmentSpec[] => {
    const out: SegmentSpec[] = [];
    for (const [tok] of pattern.matchAll(/y+|w+|Q+|'(?:[^']|'')*'|[^ywQ']+/g)) {
      const c = tok[0];
      if (c === 'y') out.push({ type: 'year', style: 'numeric' });
      else if (c === 'w' || c === 'Q') out.push({ type: c === 'w' ? 'week' : 'quarter', style: tok.length > 1 ? '2-digit' : 'numeric' });
      else out.push({ type: 'literal', text: c === "'" ? tok.slice(1, -1).replace(/''/g, "'") || "'" : tok });
    }
    return out;
  };
  const own = typeof format === 'string' ? read(format) : [];
  const fields = own.filter((s) => s.type !== 'literal').map((s) => s.type).sort().join();
  return { segments: fields === [g, 'year'].sort().join() ? own : read(g === 'week' ? "yyyy-'W'ww" : "yyyy-'Q'Q"), h12: false };
}
