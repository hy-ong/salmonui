---
'@salmonui/calendars': minor
---

Date and time picker defaults.

- **Breaking:** every picker shows a clear button while it has a value, a `DatePicker` of one day a Today button, and `DatePicker` and `TimePicker` with a time a Now button. Pass `clearable={false}`, `showTodayButton={false}` or `showNowButton={false}` to leave one out.
- **Breaking:** `TimePicker` and a `DatePicker` with a time show time columns and commit on Apply. `timePanel="list"` or `timeStep` on `DatePicker`, and `step` on `TimePicker`, keep the time list.
- **Breaking:** `DateRangePicker` without a time commits on the second date. Pass `confirm` to keep the Apply and Cancel buttons.
- **Breaking:** `DateRangePicker` swaps a typed or pasted range whose end is before its start, instead of showing an error. `order={false}` accepts such a range as it is.
- **Breaking:** `renderFooter` content sits above the picker buttons, not below them.
- The field shows the option under the pointer; `previewValue={false}` keeps showing the value.
