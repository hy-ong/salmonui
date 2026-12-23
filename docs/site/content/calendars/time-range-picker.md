---
title: TimeRangePicker
description: Two time fields for a start and an end time, popup time columns with Apply / Cancel, presets, open-ended ranges, bounds, disabled times and form values.
category: TimeRangePicker
order: 41
demos: [time-range-picker]
---

```tsx
import { TimeRangePicker } from '@salmonui/calendars/time-range-picker';
import '@salmonui/calendars/time-range-picker/styles.css';

<TimeRangePicker label="Opening hours" defaultValue={{ start: '09:00', end: '18:00' }} name="hours" />;
```

<!-- demo: time-range-picker -->

## Value

`value` / `defaultValue` are `{ start, end }` time inputs or `null`;
`onValueChange` receives `PlainTime`s. `name` posts `HH:mm/HH:mm`;
`startName` and `endName` post the two times instead.

`allowEmpty={[start, end]}` (default `[false, false]`) lets an end stay
empty: `[false, true]` takes `{ start, end: null }`, posted as `09:00/`. The
value type follows it, and `required` asks only for the other end.

Pasting two times into either field fills both: `09:00/17:30`,
`09:00 - 17:30`, or the two around `separator`.

## Props

- `confirm` (default `true`): the value changes on Apply.
- `presets` (`{ label, value }`): ranges to choose with one click. A `value`
  can be a function, called when the popup opens.
- `showNowButton` (default `false`): a Now button that sets one end to the
  current time: the end whose field opened the popup or whose columns were
  used last, then the other one while it is empty.
- `placeholderValue` (a time or `[start, end]`): where the columns start and
  the arrow keys begin while a field is empty.
- `disabled` (boolean or `[start, end]`), `id` (string or `{ start, end }`),
  `placeholder` (string or `[start, end]`).
- `order` (default `true`): a reversed range is swapped on Apply and when focus
  leaves the fields; `order={false}` allows an end before the start.
- `min`, `max`, `granularity`, `format`, `hourCycle`, `separator`.
- `isTimeDisabled(time, end)`, where `end` is `'start'` or `'end'`.
- `hourStep`, `minuteStep`, `secondStep`, `hideDisabledOptions`,
  `changeOnScroll`, `previewValue` and `renderAction` work as in [TimePicker](/docs/calendars/time-picker).

## API reference

The API reference for
[`@salmonui/calendars/time-range-picker`](/docs/reference/calendars/time-range-picker)
lists every prop, method and type. Behavior shared by the pickers is in
[Picker behavior and forms](/docs/calendars/picker-behavior).
