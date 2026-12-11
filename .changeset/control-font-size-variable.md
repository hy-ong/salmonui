---
'@salmonui/buttons': patch
'@salmonui/calendars': patch
'@salmonui/dropdowns': patch
'@salmonui/inputs': patch
---

Buttons, text and number fields, selects, comboboxes, tree selects, date fields and pickers read their `md` font size from `--salmon-control-font-size-md`, falling back to `--salmon-font-size-md`, the way they read `--salmon-control-height-md` with a fallback. The theme does not set it; a container that sizes the controls placed in it sets it (the Data Grid filter row gives its controls the cells' font size this way, instead of changing the `--salmon-font-size-md` theme token for everything inside the cell). Nothing changes where it is not set.

A single-value Combobox narrower than its input's 4rem plus its buttons (a `renderFilterCell` Combobox in a 160px filter row column) keeps its clear and trigger buttons on its one line; the field wrapped the trigger onto a second line and grew to twice the height. A Combobox whose container sets `--salmon-control-height-md` below 28px (the compact filter row: 27px) keeps that height; its 24px trigger box made it 28px. Chips still wrap as before.
