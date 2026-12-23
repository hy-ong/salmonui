---
'@salmonui/data-grid': minor
'@salmonui/locales': minor
---

Row selection.

- **Breaking:** selected rows stay selected across sort, filter, search, grouping and page changes. Pass `selection={{ persistent: false }}` to clear them as before. After select all over a remote source, a changed filter or search still clears the selection.
- Select all under a filter keeps the rows it covered when the filter changes, and select all, its removal and invert leave selected rows hidden by a filter alone.
- `selection.control: 'radio'`, `selection.isRowSelectable` and `selection.menu`, a header menu with select all, invert, clear and custom items.
