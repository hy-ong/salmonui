---
'@salmonui/dropdowns': minor
---

Select and Combobox additions.

- **Breaking:** `Combobox` makes the first match active while searching, so Enter picks it. Pass `autoHighlight={false}` for the previous behavior. A Combobox with `columns` did this before and still does, except with `creatable`: there nothing is active and Enter creates the text. `autofill` always makes the first match active.
- Groups written in the data, `searchSort`, `placement`, `matchTriggerWidth`, `onPopupScroll`, `onScrollToEnd`, start and end adornments, icons, `variant`, `warning` and `renderMoreValues`.
- `Combobox` with `multiple`: `tokenSeparators`, `maxChipLength` and `maxVisibleValues="responsive"`.
