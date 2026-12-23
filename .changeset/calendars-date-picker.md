---
'@salmonui/calendars': minor
'@salmonui/locales': minor
---

Calendar and picker additions.

- `Calendar` and `RangeCalendar`: week and quarter selection, `layout="full"` with room for content in the cells, `renderCell`, `renderHeader`, `showYearButtons` and icons for the previous and next buttons.
- `DateField`: weeks (`2026-W12`) and quarters (`2026-Q1`).
- `DatePicker`: week and quarter granularities, `presets`, `isTimeDisabled` and `selectionMode="multiple"` with typed entry, removable tags, `renderTag` and `maxVisibleValues`.
- `DateRangePicker`: time, week and quarter ranges, disabling a single end, and ids and placeholders per end.
- The pickers take `variant`, `warning`, adornments, `placement`, `container` (the element the popup renders into) and `renderAction`, which replaces the Today, Now, Cancel and Apply buttons.
