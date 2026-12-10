---
'@salmonui/inputs': minor
---

Add `Form.Section` (also `FormSection`) to `@salmonui/inputs/form`: a titled group of fields, rendered as a `<fieldset>` named by its `<legend>` `title`, with an optional `description` (`aria-describedby`). The fieldset frame is reset, the title takes the dialog title's size and weight; the space between sections and the layout of the fields inside are left to the application (a `Stack` or a `Grid`).
