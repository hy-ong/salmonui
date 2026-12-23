---
title: DateRangePicker
description: Two date fields with a separator, a popup with presets, two months side by side, the range summary and Apply / Cancel; minDays, maxDays, bounds and range form values.
category: DateRangePicker
order: 30
demos: [calendar-date-range-picker, date-range-picker-options]
---

```tsx
import { DateRangePicker, getRangeDays } from '@salmonui/calendars/date-range-picker';
import '@salmonui/calendars/date-range-picker/styles.css';

<DateRangePicker
  label="Stay"
  minDays={2}
  maxDays={14}
  presets={[{ label: 'Next 7 days', value: () => ({ start: today(), end: addDays(today(), 6) }) }]}
  onValueChange={(range) => setRange(range)}
/>;
```

## Value

`value` / `defaultValue` are `DateRange` objects (`{ start, end }`, each a
date input) or `null`; `onValueChange(range, details)` receives
`{ start: PlainDate, end: PlainDate }` and `details.iso`, the ISO 8601
interval `start/end`. `getRangeDays(range)` returns the inclusive
day count.

## The popup

- Two months side by side (`visibleMonths`, default 2, or 1 with a time
  granularity); under a narrow
  container one month shows, by a CSS container query, without measuring.
- The first click sets the start, hovering or focusing previews the range
  (`data-in-range`, `data-range-end` on the day cells), the second
  click sets the end and fires `onRangeSelect(range)`. The summary shows the range and its day count with the
  `localeText.selectedDays` plural forms.
- `confirm` commits on Apply; Cancel restores. It defaults to `false` for
  dates, which commit on the second click, and to `true` for date-times.
- `presets: { label, value }[]` render as a listbox; a `value` function is
  evaluated when the popup opens, so "last 7 days" never freezes at server
  render time. Choosing a preset commits and closes.
- `minDays` / `maxDays` disable the days that would make the span too short
  or too long once a start is chosen. `localeText.tooShort` (`{min}`) and
  `tooLong` (`{max}`) may be plural forms, chosen by that number.
- While the pointer is on a day, a time or a preset, the fields show it
  (`previewValue`, default `'hover'`; `false` turns it off).
- `isDateDisabled`, the custom cells and header, `showYearButtons`, the header
  icons and `renderAction` work as in `DatePicker`; `showTodayButton` defaults
  to `false`;
  `rangeOverDisabled: 'block' | 'allow'` (default `'block'`) decides whether a
  range may span disabled days; with `'block'` the days past the next
  disabled day cannot end the range.
- Alt+Right / Alt+Left move between the presets, the calendars, the time
  columns and the buttons (mirrored in RTL); Tab follows the same order.

## Fields

The two `DateField`s sit in one labelled group with `separator` between them
(a `ReactNode`, default an en dash). Paste on either field splits
the text on the separator (or a dash or `~`, `/`, ` - `, ` to `) and parses
both ends. `format` applies to both fields. `granularity="month"
| "year"` picks month or year ranges from the year or decade view, and
`"week" | "quarter"` picks whole weeks or quarters (the value is the first
day of each).
`min`, `max` and `strict` work as in `DatePicker`: with `strict`, an
out-of-range end moves to the nearest bound on blur.

`disabled` takes a boolean or `[start, end]`, `id` a string or
`{ start, end }`, and `placeholder` a string or `[start, end]`. With `order`
(default `true`), a reversed range is swapped when focus leaves the fields;
`order={false}` allows an end before the start.

## Date and time

`granularity="hour" | "minute" | "second"` picks date-time ranges; the popup
has a time panel for each end, and `confirm` defaults to `true`.
`isTimeDisabled(time, date, end)` disables times, where `end` is `'start'`
or `'end'`.

<!-- demo: date-range-picker-options -->

## Open-ended ranges

`allowEmpty: [start, end]` (default `[false, false]`) lets an end stay
empty, for ranges such as "from 2026-01-01 onward" or "until 2026-12-31":

```tsx
<DateRangePicker label="From" allowEmpty={[false, true]} startName="from" endName="to" onValueChange={(range) => setRange(range)} />
```

- The value carries `null` for the empty end (`{ start, end: null }`;
  never both, an empty range is `null`), and `onValueChange` receives that
  typed: with `allowEmpty={[false, true]}` the range is
  `{ start: PlainDate; end: PlainDate | null }` (`DateRangeValue`).
- Typing only the allowed end, or clearing it, commits the open-ended range.
- In the popup the first click (or Enter / Space on a day) alone is an
  open-ended range: the summary shows it with its one end, Apply commits
  it, and a second click still makes a full range. `[false, true]` fills
  the start, `[true, false]` the end; with `[true, true]` it fills the end
  when the popup opened from the end field (Alt+Down there), else the
  start. With `confirm={false}` it commits when the popup closes (Escape,
  an outside press, Tab away or the trigger); Cancel discards it.
- `required`, and a `validation.required` rule, ask only for the ends that
  may not stay empty; with `[true, true]` one end is enough. An empty range
  still fails.
- `min`, `max` and `isDateDisabled` check the end that is set; `minDays` and
  `maxDays` apply only to a full range, and an end before the start is
  still invalid.
- In a form the empty end posts `''`: `startName` / `endName` post an empty
  value, `name` an interval with an empty side (`2026-01-01/`), as does
  `details.iso`.

## Forms

`name` posts one ISO interval (`2026-11-02/2026-11-06`); `startName` and
`endName` post two ISO dates instead.

## API reference

The API reference for
[`@salmonui/calendars/date-range-picker`](/docs/reference/calendars/date-range-picker)
lists every prop, method and type. Open state, focus, forms and events
shared by the pickers are in [Picker behavior and
forms](/docs/calendars/picker-behavior); server rendering, accessibility
coverage and budgets in [SSR, accessibility and
performance](/docs/calendars/platform).
