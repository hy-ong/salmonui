---
'@salmonui/data-grid': patch
---

Data Grid fixes.

- Filtering and search: a search applied before its remote answer arrives no longer filters by the previous values, a failed facet read raises `onError`, a condition applied elsewhere replaces typed text that was not applied, and an unchanged filter is evaluated again when the columns or the time zone change.
- Editing: deleting a row with a draft keeps the dirty count right, a rejected write keeps the drafts of other rows, edits made during a write are kept, rows added to child arrays get their relation field, and settings removed from `editing` stop applying. A popup that a click in a cell opens outside the cell keeps the focus instead of losing it to the cell.
- Child grids: events, focus and lookups of a nested grid no longer reach the parent grid.
- Grouping and tree: blank group keys form one group, group captions follow the locale and currency, group chips can be dragged in both directions, a failed or aborted load settles and can be retried, and expanded rows whose load was dropped load again.
- Merged cells no longer hide differing values inside a block.
- Pinned and sticky rows take part in click selection, double-click editing, fill and row drag.
- Selection: extending a selection keeps the other cell ranges, and Ctrl shortcuts work on non-Latin keyboard layouts.
- Paging and infinite scroll: a page size change keeps the shown page, `onBeforePageChange` fires only for real changes, and blocks past the end are no longer requested over and over.
- Aggregates and exports use the grid's currency and time zone. Copied rows keep multi-line cells and column clipboard formats. Number parsing accepts U+2212, letter currency symbols and a leading percent sign.
- Restored state keeps wildcard searches, columns that share a field, and pages of an expanded tree. A failed state save is tried again.
- Lookup columns can be added after the grid was created, and their cells follow a changed `renderCell` or `cellProps`.
- Stacked headers: the lower part of a pinned heading takes clicks, drags and resizing.
- A column removed from `columns` leaves the grid, and `styles.headerCell` applies to header group cells.
