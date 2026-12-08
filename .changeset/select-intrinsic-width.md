---
'@salmonui/dropdowns': patch
---

Select and TreeSelect no longer have a fixed 12rem minimum width: without a set width the trigger fits its widest option (and the placeholder), like a native `<select>`, and keeps that width as the value changes, so a short list such as Auto / Light / Dark gets a short trigger. A set or stretched width (form fields, grids, a `className`) still wins, and the popup is still at least as wide as the trigger. Combobox drops the same 12rem minimum and takes its input's width.
