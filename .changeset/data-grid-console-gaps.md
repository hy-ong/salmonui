---
'@salmonui/data-grid': minor
---

DataGrid: three column and toolbar additions.

- Toolbar items take `tone: 'primary'` to mark the main action: the item renders `data-tone="primary"` and is drawn as a filled primary button with the theme colors a `@salmonui/buttons` Button with `tone="primary"` uses (rest, hover, pressed, disabled; a loading item keeps its fill). Its overflow menu entry is unchanged.
- Column `overflow` takes `'wrap'`: that column's text wraps as with the grid `textWrap: 'both'`. Its cells (`data-clip="wrap"`) get the same wrapping, block inset and exceptions (editors, command buttons, tree cells) as grid-level content wrap, and any `'wrap'` column turns on measured row heights when the grid mounts; its header text wraps within the header height.
- Visual change: every cell (data, aggregate, group caption, row number) now uses tabular (equal-width) figures, `font-variant-numeric: tabular-nums`, so numbers, times and dates line up down a column. Proportional digits in cells become slightly wider or narrower.
