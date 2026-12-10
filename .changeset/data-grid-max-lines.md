---
'@salmonui/data-grid': minor
---

DataGrid: column `maxLines` caps wrapped cell text (`overflow: 'wrap'`, or the grid `textWrap` `'content'` / `'both'`). Text longer than that many lines ends in an ellipsis, hovering a cut-off cell shows its full text as the tooltip (`title`, as `ellipsisWithTooltip` does), and measured rows grow no taller than the limit. Editors, tree cells, the header and text that does not wrap are unchanged.
