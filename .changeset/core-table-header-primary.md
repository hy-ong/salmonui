---
'@salmonui/core': patch
'@salmonui/data-grid': patch
'@salmonui/dropdowns': patch
'@salmonui/gantt': patch
'@salmonui/layout': patch
---

Table column headings now take the primary color by default, with the text, sort, filter and menu icons, the select-all checkbox, the resize handle and the focus ring colored automatically from it: near-white on a dark primary, near-black on a light one, at 4.5:1 or more for text and icons and 3:1 for the focus ring. This applies to the column headings of the Data Grid, Tree Grid and Pivot Table, the `Table` header row, the multi-column Combobox and the Gantt timeline (one header band with its grid pane). The Data Grid filter bar, summary and footer rows, the pivot grand total and the editor toolbars keep the neutral `--salmon-surface-header`. The table header surface (`surfaces.tableHeader`) now defaults to `'primary'`; set it to another hex color for a different header color. In the dark scheme a `'primary'` surface (the default table header, and a sidebar or app bar set to `'primary'`) takes the dark scheme's own primary (`--salmon-color-primary`, `#5c94a5` for a `#0e4d5c` seed) instead of the seed, so it stands apart from the dark rows, with its text and icons colored from that; a hex surface keeps one color in both schemes. Under `prefers-contrast: more` a surface whose text has under 7:1 moves its color away from the text until it has (the default blue header darkens to `#0f4cd3`). A nested `ThemeProvider` paints its tables with its own primary color.

In forced-colors mode the Data Grid's built-in icons (sort, filter, column menu, group and detail toggles, pager arrows and the rest) paint with the system text colors. They used the theme color the system color replaced, so they disappeared on a light-text header or in the dark scheme.
