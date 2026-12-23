---
'@salmonui/pivot-table': patch
---

Pivot table fixes.

- Incremental updates no longer aggregate into the wrong member after many field layouts, number ranges follow changed data, and date fields grouped by several parts can be filtered.
- Quick successive model changes keep the last one, moving a field keeps two summaries of one field apart, and drafts no longer undo changes made meanwhile.
- Tabular rows get a column per date part and the first matching rule sets the tone. Edits in a drill-through write to the right row after a delete.
- Failures of the first load, of members and of drill-through reach `onError`.
- Toolbars and field lists keep a tab stop when the focused control is removed or disabled.
