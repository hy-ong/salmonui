---
title: DatePicker
description: A segmented date field with a popup calendar dialog; month and year pickers, min and max, disabled days, custom day cells, and an ISO form value.
category: DatePicker
order: 20
demos: [calendar-date-picker, date-picker-data-grid]
---

```tsx
import { DatePicker } from '@salmonui/calendars/date-picker';
import '@salmonui/calendars/date-picker/styles.css';

<DatePicker label="Arrival" defaultValue="2026-11-23" min="2026-11-05" max="2026-12-20" name="arrival" />;
```

`DatePicker` is a segmented `DateField` (one spinbutton per segment), a
calendar button and a popup dialog that holds a `Calendar` (the WAI-ARIA APG
"Date Picker Dialog" pattern).

## Value

`value` / `defaultValue` accept a `PlainDate`-like object (`{ year, month,
day }`, which `Temporal.PlainDate` satisfies), an ISO string
(`'2026-11-23'`) or a `Date` (an instant, read in `timeZone`).
`onValueChange(value, details)` receives a frozen `PlainDate` (ISO
`toString()` / `toJSON()`) or `null`, and `details` with `source`
(`'pointer' | 'keyboard' | 'touch' | 'api'`), `reason` (`'input'`,
`'calendar'`, `'time'`, `'preset'`, `'now'`, `'apply'`, `'clear'`, `'reset'`,
`'strict'`) and `iso`, the
form value. It fires for user changes only: a new `value` prop never
echoes.

## The popup calendar

The calendar props of `Calendar` are forwarded to the popup: `min`, `max`
(out-of-range days are disabled and navigation stops at the bounds),
`firstDayOfWeek`, `showWeekNumbers`, `weekRule`, `weekdayFormat`,
`calendar`, `showTodayButton`, `showOutsideDays`, `renderDay`, `renderCell`,
`renderHeader`, `getDayProps`, `showYearButtons` and the header icons
(`previousIcon`, `nextIcon`, `previousYearIcon`, `nextYearIcon`).
`isDateDisabled` also decides validity: a typed or pasted disabled date makes
the field `aria-invalid` and shows `errorMessage`. `view` / `onViewChange` and `focusedValue` /
`onFocusedValueChange` control the popup's navigation.

The trigger has `aria-haspopup="dialog"` and `aria-expanded`; the popup is
in the top layer, below the field, flipped above when there is no room and
shifted onto the screen. On open, focus moves to
`defaultFocusedValue`, else the selected day, else `placeholderValue`, else
today; Escape closes and returns focus to
where it was.

## Format and parsing

`format` takes `Intl.DateTimeFormatOptions` or a pattern of the Data Grid
pattern grammar (`'dd/MM/yyyy'`, `'yMMMd'`); the segments follow it.
Paste on any segment parses the whole text: ISO always, then the field's
own segment order, then `inputFormats`, then your `parse(text, { locale })`.

## Month and year pickers

`granularity="month"` shows month and year segments and opens the year view
(a grid of months); `granularity="year"` a year segment and the decade view.
The value is a `PlainDate` on day 1 (January 1), and the form value is
`YYYY-MM` (`YYYY`).

```tsx
<DatePicker label="Billing month" granularity="month" name="month" />
```

## Weeks and quarters

`granularity="week"` and `"quarter"` pick a whole period. The value is a
`PlainDate` on the first day of the period, and the form value and
`details.iso` are that date:

| `granularity` | Value | Form value | Field shows |
| --- | --- | --- | --- |
| `'week'` | first day of the week (`firstDayOfWeek`, else the locale's) | `YYYY-MM-DD` | `2026-W12` |
| `'quarter'` | day 1 of the quarter's first month | `YYYY-MM-DD` | `2026-Q1` |

```tsx
<DatePicker label="Sprint week" granularity="week" firstDayOfWeek={1} weekRule="firstFourDayWeek" />
```

## Multiple dates

`selectionMode="multiple"` takes arrays in `value`, `defaultValue` and
`onValueChange`. The chosen dates show as removable tags and the form value
joins them with commas. Only granularities without a time are supported, as
in Ant Design.

A segmented field follows the tags. A date is added when its last segment is
complete, on Enter, on paste, and when focus leaves the picker; one that is
out of range or disabled stays in the field as invalid and is dropped on
blur. Backspace in the empty field removes the last tag. `editable={false}`
leaves the field out.

```tsx
<DatePicker label="Holidays" selectionMode="multiple" defaultValue={['2026-12-24', '2026-12-31']} name="holidays" />
```

- `maxVisibleValues`: a number of tags, or `'responsive'` for as many as fit
  on one line; the rest is counted in a "+N" (`localeText.moreDates`).
- `renderTag({ date, label, disabled, remove })` replaces a tag, its remove
  button included.

## Presets and actions

- `presets: { label, value }[]`, where `value` is a date input or a function
  that returns one. Choosing a preset commits and closes.
- `confirm` keeps a choice as a draft until Apply; Cancel, Escape and an
  outside press discard it. It is `false` for dates and for the time list,
  `true` with time columns.
- `showTodayButton` (default `true` with `granularity="day"` and one date,
  else `false`) shows Today under the calendar.
- `showNowButton` (default `true` with a time granularity) shows a Now button
  that commits and closes. It is disabled when the current time is disabled.

## Popup and field slots

- `renderAction({ action, text, disabled, onClick })` replaces the buttons of
  the popup; `action` is `'today'`, `'now'`, `'cancel'` or `'apply'`.
- `previewValue` (default `'hover'`): the field shows the date, time or
  preset under the pointer; `false` keeps the value. The value and the form
  value do not change.
- `renderFooter()` adds content under the panel, above its buttons.
- `renderPanel(panel)` wraps or replaces the panel.
- `placement`: `'bottom-start'`, `'bottom-end'`, `'top-start'` or `'top-end'`.
- `variant`: `'outlined'`, `'filled'`, `'borderless'` or `'underlined'`.
- `warning` styles the field as a warning.
- `startAdornment`, `endAdornment`: content inside the field.
- `triggerIcon` replaces the icon of the trigger button.

## Data Grid editor

The Data Grid's built-in `date` and `datetime` editors keep the grid's own
compact picker, so a grid never loads the full `DatePicker`. To edit a
column with `DatePicker`, pass `datePickerEditor()` from
`@salmonui/calendars/date-picker/data-grid` as the column's `renderEditor`. The
column's `editorProps` (`min`, `max`, `firstDayOfWeek`, `calendar`,
`weekRule`, `showWeekNumbers`, `weekdayFormat`, `showTodayButton`,
`showOutsideDays`, `showYearButtons`, the header icons, `isDateDisabled`,
`format`, `inputFormats`, `hourCycle`, `timePanel`, `timeStep`, `hourStep`,
`minuteStep`, `secondStep`, `hideDisabledOptions`, `changeOnScroll`,
`isTimeDisabled`, `showNowButton`, `confirm`, `presets`, `previewValue`,
`renderFooter`, `renderPanel`, `renderAction`, `placement`, `variant`,
`minTime`, `maxTime`, `locale`, `timeZone`, `popupMode`, `strict`,
`clearable`, `placeholder`, `className`, `style`) reach the
picker under the same names, and the options
apply to every cell of the column. In a cell `clearable`, `showTodayButton`
and `showNowButton` default to `false`:

```tsx
import { datePickerEditor } from '@salmonui/calendars/date-picker/data-grid';
import '@salmonui/calendars/date-picker/styles.css';

const columns = [
  { field: 'due', type: 'date', renderEditor: datePickerEditor(), editorProps: { min: '2026-01-01', firstDayOfWeek: 1, calendar: 'japanese' } },
  { field: 'at', type: 'datetime', renderEditor: datePickerEditor({ granularity: 'minute', timeZone: 'UTC' }), editorProps: { timeStep: 15 } },
];
```

Date-only cells are read as the UTC midnight the grid stores and written
back as ISO dates; date-times are written as `Date` instants in
`timeZone` (else the browser zone). Enter saves and Escape cancels the edit
as in any grid editor; inside the open popup Escape only closes the popup.
The editor is its own subpath, so it adds nothing to the Data Grid bundle.

<!-- demo: date-picker-data-grid -->

## Design notes

- The value is a `PlainDate`, not a `Date`, so a date never shifts across
  time zones.
- The Data Grid `date` / `datetime` editors are not the `DatePicker`
  component: the `DatePicker` editor is opt-in through `datePickerEditor`,
  because loading the full picker by default would grow every Data Grid
  bundle.

## API reference

The API reference for
[`@salmonui/calendars/date-picker`](/docs/reference/calendars/date-picker) and
[`@salmonui/calendars/date-picker/data-grid`](/docs/reference/calendars/date-picker-data-grid)
lists every prop, method and type. Open state, focus, forms and events
shared by the pickers are in [Picker behavior and
forms](/docs/calendars/picker-behavior); server rendering, accessibility
coverage and budgets in [SSR, accessibility and
performance](/docs/calendars/platform).
