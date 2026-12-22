---
title: TimeRangePicker
description: Two time fields for a start and an end time, popup time columns with Apply / Cancel, bounds, disabled times and form values.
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

## Props

- `confirm` (default `true`): the value changes on Apply.
- `disabled` (boolean or `[start, end]`), `id` (string or `{ start, end }`),
  `placeholder` (string or `[start, end]`).
- `order` (default `true`): a reversed range is swapped when focus leaves the
  fields; `order={false}` allows an end before the start.
- `min`, `max`, `granularity`, `format`, `hourCycle`, `separator`.
- `isTimeDisabled(time, end)`, where `end` is `'start'` or `'end'`.
- `hourStep`, `minuteStep`, `secondStep`, `hideDisabledOptions` and
  `changeOnScroll` work as in [TimePicker](/docs/calendars/time-picker).

## API reference

The API reference for
[`@salmonui/calendars/time-range-picker`](/docs/reference/calendars/time-range-picker)
lists every prop, method and type. Behavior shared by the pickers is in
[Picker behavior and forms](/docs/calendars/picker-behavior).
