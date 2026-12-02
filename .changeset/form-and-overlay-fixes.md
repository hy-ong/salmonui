---
"@salmonui/core": minor
"@salmonui/overlays": minor
"@salmonui/notifications": patch
"@salmonui/navigation": patch
"@salmonui/inputs": minor
"@salmonui/dropdowns": minor
"@salmonui/calendars": minor
"@salmonui/data-grid": patch
---

Form, dialog and toast fixes found while moving an application from antd.

**Changed behavior**

- A modal `Dialog` or `Drawer` without `keepMounted` now renders into the
  nearest `[dir]` element, theme scope or `body` after hydration, so a
  dialog opened inside a `<form>` no longer nests its form in it. A submit
  button inside the dialog no longer submits an outer form, and CSS that
  reaches a dialog through its old ancestors (`.page .salmon-dialog-body`)
  no longer matches. The server markup is unchanged.
- A controlled `TextField` keeps its value on a form reset and no longer
  receives `onValueChange` with reason `reset`, as the form docs describe.
- After a pointer press moves focus out of a field, its blur error shows on
  the release of that press, so the press still lands on the element under
  the pointer. Keyboard blurs show errors at once as before.

**New**

- `Select`, `Combobox`, `DatePicker`, `DateRangePicker` and `TimePicker`
  take `validation`. A `Form` runs their rules with those of the inputs
  fields, so all errors show together and the first invalid field takes
  focus.
- A `validation.required` rule marks the field required (`aria-required`
  and the required mark) without a separate `required`.

**Fixes**

- The toaster stays above modal dialogs opened after it.
- The `Pager` lays out its parts in one row, so its gap applies.
- A `Field` around an element without `setCustomValidity` no longer throws
  when a custom rule fails.
- A `DataGrid` with `renderRow` and no rows no longer warns about its
  built-in empty row in development.
