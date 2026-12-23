---
'@salmonui/calendars': patch
---

Calendar and picker fixes.

- Calendar: the old range is hidden while a new one is picked, previous and next move the whole window with several months, month and year cells whose day is disabled are disabled, and Today selects the first day of the period in month and year calendars.
- DateField: typing a year no longer turns February 29 into 28, `00` is no month, day or year, and `autoFocus` works.
- Pickers: only the first invalid control of a form takes the focus, a form reset clears partly typed segments, a modal sheet with `openOnFocus` no longer reopens itself, and Enter in a time list skips disabled times.
- A picker without a set width no longer grows when its clear button appears: the room of the button is kept while the picker is empty.
- DatePicker marks `minTime` and `maxTime` errors on the segments. DateRangePicker pastes ranges in the field format, and order and length errors mark both fields. TimePicker compares values down to its granularity.
