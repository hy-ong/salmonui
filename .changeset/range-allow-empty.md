---
"@salmonui/calendars": minor
---

`DateRangePicker` takes `allowEmpty: [start, end]` for open-ended ranges
("from 2026-01-01 onward", "until 2026-12-31"). An end allowed empty
carries `null` in the value (typed by `DateRangeValue`), posts `''` in a
form, and is not asked for by `required`. The default `[false, false]`
keeps today's behavior.
