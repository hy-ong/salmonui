import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { LocaleProvider } from '@salmonui/core/locale';
import { zhHant } from '@salmonui/locales/zh-Hant';
import { Calendar, RangeCalendar } from '@salmonui/calendars/calendar';
import { DateField, TimeField } from '@salmonui/calendars/date-field';
import { DatePicker } from '@salmonui/calendars/date-picker';
import { DateRangePicker } from '@salmonui/calendars/date-range-picker';
import { TimePicker } from '@salmonui/calendars/time-picker';

// Every calendars family reads the nearest LocaleProvider:
// the zh-Hant pack and its locale reach the markup, the Calendar and
// DateField a picker composes read their own families, and a component's own
// `localeText` / `locale` still win over the provider.

const zh = (el: ReactElement): string => renderToString(h(LocaleProvider, { locale: 'zh-Hant', localeText: zhHant }, el));

describe('calendars families under LocaleProvider', () => {
  it('calendar: provider text and locale; own localeText and locale win', () => {
    const html = zh(h(Calendar, { defaultValue: '2026-11-23', showWeekNumbers: true }));
    assert.match(html, /aria-label="上個月"/);
    assert.match(html, /aria-label="下個月"/);
    assert.match(html, /2026年11月/);
    assert.match(html, /aria-label="第 \d+ 週"/);
    assert.match(html, /abbr="週次"/);
    assert.doesNotMatch(html, /第 {2}週/);
    const own = zh(h(Calendar, { defaultValue: '2026-11-23', locale: 'en-US', localeText: { previousMonth: 'Back' } }));
    assert.match(own, /aria-label="Back"/);
    assert.match(own, /aria-label="下個月"/);
    assert.match(own, /November 2026/);
    assert.match(zh(h(RangeCalendar, { defaultValue: { start: '2026-11-02', end: '2026-11-05' } })), /aria-label="上個月"/);
  });

  it('dateField: DateField and TimeField read one family', () => {
    const html = zh(h(DateField, { 'aria-label': 'D' }));
    assert.match(html, /aria-valuetext="空白"/);
    assert.match(html, /aria-label="年"/);
    assert.match(html, />年<\/span>/);
    assert.match(zh(h(TimeField, { 'aria-label': 'T' })), /aria-label="時"/);
    assert.match(zh(h(DateField, { 'aria-label': 'D', localeText: { empty: 'Nothing' } })), /aria-valuetext="Nothing"/);
  });

  it('datePicker: own family, and the composed DateField reads its family', () => {
    const html = zh(h(DatePicker, { 'aria-label': 'Due', clearable: true, defaultValue: '2026-11-23' }));
    assert.match(html, /aria-label="選擇日期"/);
    assert.match(html, /aria-label="清除"/);
    assert.match(html, /aria-label="年"/);
    const own = zh(h(DatePicker, { 'aria-label': 'Due', localeText: { chooseDate: 'Pick' } }));
    assert.match(own, /aria-label="Pick"/);
    assert.match(own, />年<\/span>/);
  });

  it('dateRangePicker', () => {
    const html = zh(h(DateRangePicker, { 'aria-label': 'Stay' }));
    assert.match(html, /aria-label="選擇日期範圍"/);
    assert.match(html, /aria-label="開始日期"/);
    assert.match(html, /aria-label="結束日期"/);
    assert.match(zh(h(DateRangePicker, { 'aria-label': 'Stay', localeText: { startDate: 'From' } })), /aria-label="From"/);
  });

  // The validity message reaches the DOM in an effect (`setCustomValidity`, tests/browser/pickers.spec.ts), so these
  // tests record what the render reads: the plural form, and the calendar of the message dates.
  it('dateRangePicker: the length messages pick a plural form', () => {
    const picked = (props: Record<string, unknown>, key: string): string => {
      let form = '';
      const message = Object.defineProperties({}, Object.fromEntries(['=1', 'one', 'few', 'many', 'other'].map((name) => [name, { get: () => ((form = name), name) }])));
      renderToString(h(DateRangePicker, { 'aria-label': 'Stay', locale: 'ru', localeText: { [key]: message }, ...props } as never));
      return form;
    };
    const days = (end: string) => ({ defaultValue: { start: '2026-12-01', end } });
    assert.deepEqual([3, 5, 21].map((minDays) => picked({ ...days('2026-12-01'), minDays }, 'tooShort')), ['few', 'many', 'one']);
    assert.deepEqual([1, 2].map((maxDays) => picked({ ...days('2026-12-09'), maxDays }, 'tooLong')), ['=1', 'few']);
  });

  it('the dates of the picker messages use the popup calendar: Gregorian by default, calendar and -u-ca- when set', () => {
    const calendarOf = (el: ReactElement): string[] => {
      const Original = Intl.DateTimeFormat;
      const seen: string[] = [];
      Intl.DateTimeFormat = class extends Original {
        constructor(locale?: string | string[], options?: Intl.DateTimeFormatOptions) {
          super(locale, options);
          if (options?.dateStyle === 'medium') seen.push(this.resolvedOptions().calendar);
        }
      } as never;
      try {
        renderToString(el);
      } finally {
        Intl.DateTimeFormat = Original;
      }
      return seen;
    };
    for (const picker of [DatePicker, DateRangePicker]) {
      const used = (props: Record<string, unknown>) => calendarOf(h(picker as never, { 'aria-label': 'D', ...props }));
      assert.deepEqual(used({ locale: 'th-TH' }), ['gregory']);
      assert.deepEqual(used({ locale: 'fa-IR' }), ['gregory']);
      assert.deepEqual(used({ locale: 'fa-IR', calendar: 'persian' }), ['persian']);
      assert.deepEqual(used({ locale: 'th-TH-u-ca-buddhist' }), ['buddhist']);
    }
  });

  it('timePicker', () => {
    const html = zh(h(TimePicker, { 'aria-label': 'At' }));
    assert.match(html, /aria-label="選擇時間"/);
    assert.match(html, /aria-label="時"/);
    assert.match(zh(h(TimePicker, { 'aria-label': 'At', localeText: { openTimeList: 'Times!' } })), /aria-label="Times!"/);
  });
});
