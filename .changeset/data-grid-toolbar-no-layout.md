---
'@salmonui/data-grid': patch
---

DataGrid toolbar: a toolbar without layout (inside a `display: none` container such as an inactive tab, or in a DOM without layout such as jsdom) read its width as 0 and moved every item into the "more" menu, caching item widths of 0, so when the container was shown again at a narrow width the items no longer moved into the menu. A width of 0 now leaves the items in place, and the toolbar measures once it has a size.
