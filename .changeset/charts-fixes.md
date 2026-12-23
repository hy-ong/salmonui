---
'@salmonui/charts': patch
---

Chart fixes.

- Chart: series with their own data stack and share table rows by x, indicators and trendlines skip missing values, columns side by side share a tooltip, logarithmic axes zoom by ratio, and a cancelled pointer no longer commits a zoom or selection.
- Legends taller than the drawing page in every chart family, and plots and legends leave Ctrl, Alt and Cmd shortcuts to the browser.
- Canvas marks redraw on every theme change. A state setter as `ref` no longer renders forever.
- RangeSelector and StockChart: the default selection follows data that loads later, arrow keys always reach the next snap position, and a custom range can be typed year first.
- Barcodes: Data Matrix 144x144, GS1 Data Matrix and PDF417 symbols that could not be read are encoded correctly, and `onInvalid` fires once per failed encode.
- Gauge, HeatMap, TreeMap, SankeyChart, GeoMap, pie, funnel, Bullet and Sparkline: corrected legends, labels, keyboard focus, RTL tooltips and missing values. Overlapping y labels of a HeatMap are hidden unless `labelOverlap` is `'none'`, and `emptyPoints: 'drop'` draws the line on past a missing point.
- Exported numbers are read in the chart's locale.
