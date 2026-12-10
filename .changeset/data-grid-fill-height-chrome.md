---
'@salmonui/data-grid': patch
'@salmonui/gantt': patch
---

A Data Grid with a percentage `height` (such as `height="100%"`) now fits its parent with the toolbar and pager included: the grid and its toolbar, adaptive bar, group drop area and pager sit in one `salmon-data-grid-fill` box that takes the height, and the rows take what is left. Before, the rows alone took the full height and the toolbar and pager overflowed the parent. A numeric or length `height` still sets the viewport alone. The Gantt grid pane keeps its borderless grid inside the new box.
