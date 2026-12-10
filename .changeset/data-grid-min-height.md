---
'@salmonui/data-grid': minor
---

DataGrid: `minHeight` (px or a CSS length) keeps a percentage-`height` grid, toolbar and pager included, at least that tall. In a parent that leaves less room, such as a `Stack.Item grow` below content taller than the screen, the grid keeps that height and its scrolling ancestor scrolls instead of the grid shrinking to a sliver. Ignored for px, length and `'auto'` heights; without it nothing changes.
