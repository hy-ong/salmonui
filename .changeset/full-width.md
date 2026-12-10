---
'@salmonui/buttons': minor
'@salmonui/inputs': minor
'@salmonui/dropdowns': minor
'@salmonui/calendars': minor
'@salmonui/query-builder': patch
---

Add `fullWidth` (output as `data-full-width`): the control fills the inline size of its container. On `Button`; on the text-entry fields of `@salmonui/inputs` (`TextField`, `TextArea`, `NumberField`, `MaskedField`, `ColorField`); on `Select`, `Combobox` and `TreeSelect`; and on the pickers and fields of `@salmonui/calendars` (`DatePicker`, including its date-time granularities, `TimePicker`, `DateRangePicker`, `DateField`, `TimeField`), where a labelled field fills the width with its control. Without it every control keeps its own width. QueryBuilder passes `fullWidth` in `editorProps.value` to its text, number, date, select and combobox editors.
