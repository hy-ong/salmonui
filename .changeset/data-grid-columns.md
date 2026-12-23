---
'@salmonui/data-grid': minor
---

Column options.

- `headerColSpan` lets a heading cover the next columns. Its resize edge, resize keys and auto-size act on all of them, in proportion to their widths.
- `visibleFrom` hides a column below a viewport breakpoint, without changing the user's own column choices or the saved state.
- `defaultColumn` fills in the fields a column leaves out.
- `sortOrder`, `defaultSort`, `sortPriority` and `sortTooltip`; `sorting.tooltip` names the next sort step on every sortable header.
- `rowHeader` marks row header cells. Row, cell and header props take any HTML attribute and event the grid does not manage itself, `headerProps` may be a function, and `getHeaderRowProps` covers the header rows.
