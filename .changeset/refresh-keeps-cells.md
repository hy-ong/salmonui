---
'@salmonui/data-grid': patch
---

`api.refresh()` no longer re-renders every visible cell. Cell snapshots are kept across a refresh and revalidated by value and formatted text, so a cell whose value did not change does not re-render, while rows mutated in place still show their new values. Rows, and cells with `renderCell`, a function `cellProps` / `cellClassName`, or a grid-level `getCellProps` (they can read any field of the row), still re-render on each refresh.

Fixed: cells with `renderCell`, a function `cellProps` / `cellClassName`, or a grid-level `getCellProps` now re-render when their row object is replaced (a data source patch, `setRowData`, an edit commit). Before, a template that read another field of the row kept showing the old value until its own value changed.
