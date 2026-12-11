---
'@salmonui/data-grid': patch
---

Auto-size (double-clicking a header edge, `Ctrl+Alt+Enter`, the column menu items and `api.autoSizeColumns()`) now sets a column to exactly what it shows: the wider of its header, with the sort, filter, group and menu icons it displays, and its rendered cells, each with its own padding and border. It no longer adds a fixed 28 px to every column, measures what `renderCell` renders instead of the raw value (an enum or ISO date string), narrows template columns that are wider than their content, and gives the same width when repeated. With `resizeMode="auto"` the auto-sized column, and a column resized from the keyboard, keep their new width while the other columns re-fit, instead of being stretched again (a keyboard narrowing could make the column wider).
