---
'@salmonui/data-grid': patch
---

Measured rows (`estimatedRowHeight`, row templates) space multi-line cell content by the normal line height instead of one row height per line, and centre cell content in the row: two lines take 43 px instead of 71 px, and a one-line cell keeps its place. With `textWrap: 'content'`, a short cell next to a wrapped one is now centred in the taller row. Detail row content uses the normal line height too (it took the row height as its line height in fixed-height grids).

With `textWrap: 'content'` or `'both'`, rows of controls stay one row high: group captions, inline editors, command buttons, tree toggles and detail rows no longer take the wrapped-text padding (a 36 px row grew to 42 px for a caption and 46 px while editing, so a row jumped when editing started).

Rows sized by `getRowHeight` centre their cell text in their own height instead of the grid's `rowHeight` (a 64 px row put the text near the top, a 32 px row overflowed by 4 px), and a row span drawn from a later row keeps its text centred in the span's first row.
