---
'@salmonui/navigation': patch
'@salmonui/data-grid': patch
'@salmonui/core': patch
---

`TabPanel fill` with a Data Grid at `height="100%"` in a Dialog without a `height` no longer collapses the grid to its border (2 px) with the Dialog stuck at a small height. The Dialog now keeps its content height with few rows, the grid as tall as its rows; with more rows it grows to its maximum height (the screen less 32 px), then the rows scroll inside the grid and its pager stays at the bottom above the footer, while the body does not scroll. The same content still fills a Drawer or a Dialog with a `height`, so one `Tabs` serves both. A Data Grid at a percentage height placed directly in a Dialog or Drawer body behaves the same way.

A Dialog or Drawer body lays out a child marked `data-salmon-fill` (the percentage-height Data Grid, and `Tabs` while a `fill` panel is selected) as a flexible child, and a percentage-height Data Grid inside counts its rows' height there. Elsewhere a percentage height works as before and needs a parent with a definite height.
