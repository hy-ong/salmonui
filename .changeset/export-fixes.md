---
'@salmonui/export': patch
---

Export fixes.

- XLSX: number formats use the grid's currency, dates before March 1900 are correct, `bigint`, `NaN` and `Infinity` cells carry their text, a format's own time zone applies, and text over 32,767 characters or sheet names with outer apostrophes no longer make Excel repair the file.
- PDF: a Node `Buffer` font is no longer changed in place, narrow spaces, U+2212 and direction marks print, group captions keep their aggregates, and SVG arcs, percentage sizes and text anchors draw correctly.
- iCalendar: January events in zones with daylight saving time have an offset.
- Pivot exports: `streamPivotCsv` honors `rowRange`, outer labels are kept across row windows and `includeRow`, and XLSX and raw CSV write the text of a cell hook.
