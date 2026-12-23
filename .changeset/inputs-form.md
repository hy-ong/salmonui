---
'@salmonui/calendars': minor
'@salmonui/core': minor
'@salmonui/dropdowns': minor
'@salmonui/inputs': minor
---

`Form` can hold the values of its fields.

- **Breaking:** `Form` marks its required fields by default. Pass `requiredMark={false}` to leave the marks out, or `requiredMark={{ optional: '(optional)' }}` to mark the other fields.
- `useForm` reads, writes, validates, resets and submits a form. `onFinish`, `initialValues`, nested names, `FormList`, `useWatch`, `FormWatch`, `FormProvider` and `ErrorList` build on it, and `preserve` keeps or drops the value of an unmounted field.
- `Form` takes `layout`, `size`, `disabled` and `scrollToFirstError`.
- New rules: length, enum, whitespace, transform, warning-only, debounce, validate-first and dependencies.
- Fields, Select, Combobox, TreeSelect, Listbox, AutoComplete, Cascader, Transfer and the date and time pickers read and write the form's values and take a label `tooltip` and `hasFeedback`; the text fields, dropdowns and pickers also take `warning`.
