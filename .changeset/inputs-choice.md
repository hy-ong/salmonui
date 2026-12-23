---
'@salmonui/inputs': minor
---

Choice controls.

- **Breaking:** picking the selected `Rating` step again clears it to `min` with the reason `clear`. Pass `clearOnReselect={false}` to keep the value.
- `Rating`: `tooltips` and `keyboard={false}`.
- `CheckboxGroup` and `RadioGroup` take `options` and string, number or boolean values. `RadioGroup` takes `appearance="button"` and `fullWidth`.
- `Switch`: `loading`, `checkedContent` and `uncheckedContent`.
