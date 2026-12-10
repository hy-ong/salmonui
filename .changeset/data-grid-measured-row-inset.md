---
'@salmonui/data-grid': minor
---

DataGrid: cells of measured rows (`estimatedRowHeight`, content `textWrap`, `overflow: 'wrap'` columns, `renderRow`) take the same block inset as text-wrapped cells, so content that grows to several lines, such as a `renderCell` whose badges or text break into lines, no longer touches the row lines. A row of one text line keeps the row height. Visual change: rows of measured grids whose content spans several lines, or is taller than one text line (a control in `renderCell`), become taller by that inset; built-in editors, command buttons, tree cells, group captions and detail rows are unchanged.
