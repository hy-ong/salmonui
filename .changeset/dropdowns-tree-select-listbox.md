---
'@salmonui/dropdowns': minor
---

TreeSelect and Listbox.

- **Breaking:** `TreeSelect` with `indicator="checkbox"` and cascading checks holds only the checked leaves in its value, no longer their parents. Pass `checkedStrategy="all"` for the previous value, or `"parent"` for the topmost full branches.
- `TreeSelect`: `defaultExpandAll`, `showLines`, `renderExpandIcon`, `maxSelected`, `maxChipLength`, `maxVisibleValues="responsive"`, `renderMoreValues`, `placement`, popup width and scroll props, adornments, icons, `variant` and `warning`.
- `TreeSelect` and `Listbox` take `label`, `description`, `errorMessage`, `invalid`, `validation`, `tooltip` and `hasFeedback` like `Select`. `onBlur` of a Listbox also fires for its search field and select-all row.
