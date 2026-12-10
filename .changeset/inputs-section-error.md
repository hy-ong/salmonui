---
'@salmonui/inputs': minor
---

Errors that belong to no single field. `Form.Section` takes `error`: an error of the whole group ("Assign at least one slot") shown below its title and description in the field error's look (`.salmon-field-error`, plus `.salmon-form-section-error` for its spacing), announced with `role="alert"` and referenced by the fieldset's `aria-describedby`. `FieldError` rendered outside any field is now a standalone error in the same look: it shows its `children` with `role="alert"` (nothing while they are null); before, it rendered nothing outside a field. Inside a field it is unchanged.
