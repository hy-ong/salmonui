---
'@salmonui/dropdowns': patch
---

A `Select` or `Combobox` with a `name` inside a `Form` shows the form's `validationErrors` for that name until its value changes, as a `TextField` does, also without `validation`. Before, server errors showed only on dropdowns that had `validation`. Inside a `Field`, the Field keeps showing them, so they do not appear twice.
