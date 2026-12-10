---
'@salmonui/inputs': minor
'@salmonui/query-builder': patch
---

`requiredMark` marks a label without validation. `TextField`, `TextArea`, `FileUpload` and `Form.Section` take `requiredMark`, and on them and on `Field`, `true` now shows the required asterisk whether or not the control is `required`, inside a `Form` or not, without adding the native `required` constraint or a rule; `false` still opts a field out under a `Form requiredMark`. `Form.Section requiredMark` marks the section title (and, like any marking ancestor, the required fields inside). `TextField` and `TextArea` with `requiredMark` set `aria-required="true"` on the input, and `Field` sets `inputProps['aria-required']`, so the requirement is announced; the asterisk itself stays decorative. Behavior change: a `Field` with `requiredMark` whose control is not required used to show no mark and now shows it. Fix: an `aria-required` passed to `TextField` or `TextArea` is no longer dropped when no `validation.required` rule is set. QueryBuilder routes `requiredMark` in `editorProps.value` to its text editor only.
