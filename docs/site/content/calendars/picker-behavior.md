---
title: Picker behavior and forms
description: What DatePicker, DateRangePicker and TimePicker share: open state, popup modes, ref methods, focus events, disabled and read-only, clear button, placeholder, form values, validation and reset.
category: Common behavior
order: 50
demos: [calendar-picker-forms, calendar-picker-behavior, calendar-picker-validation]
---

These props and behaviors are the same on `DatePicker`, `DateRangePicker`,
`TimePicker` and `TimeRangePicker`.

## Open state and popup

- `open` / `defaultOpen` / `onOpenChange(open, { source, reason })`.
  `reason` is `'trigger'`, `'keyboard'`, `'focus'`, `'field'`, `'escape'`,
  `'outside'`, `'tab'`, `'select'`, `'apply'`, `'cancel'` or `'api'`. To veto
  an open or close, control
  `open` and do not update it. `defaultOpen` takes effect after
  hydration: the server never renders a popup.
- `openOnFocus` opens when focus enters the field.
- `ref` receives `{ element, focus(), blur(), open(), close() }`.
- `onFocus` / `onBlur` fire once when focus enters or leaves the whole field
  group, popup included.
- `popupMode: 'popover' | 'modal' | 'auto'`:
  `'popover'` is a top-layer popup anchored to the field; `'modal'` a
  `<dialog>` bottom sheet with a Close button; `'auto'` (default) decides
  when opening, in the event handler, with
  `matchMedia('(pointer: coarse) and (max-width: 640px)')`.
- `container`: the element the popup renders into. Without it, the
  `popupContainer` of [`ConfigProvider`](/docs/data-grid/config-provider) applies, and
  without that the popup renders inside the picker. An element outside the
  open modal dialog around the picker is not used. The focus events, Tab
  order and direction stay those of the picker.
- Keys: Alt+Down opens, Alt+Up and Escape close and return focus
  to the field; in popover mode Tab leaves the popup and closes it, in modal
  mode Tab stays inside.

## Field

- `disabled`: no tab stops, no popup.
- `readOnly`: focusable, no edits, no popup.
- `placeholder` is a watermark shown while the field is empty and not
  focused.
- `clearable` (default `true`) shows a clear button while there is a value
  (its room is kept while there is none, so the width stays the same);
  clearing fires `onValueChange(null)`
  with `reason: 'clear'` and `onClear`.
- `editable={false}` makes the segments
  read-only; a click on the field opens the popup.
- `label`, `description` and `errorMessage` are wired to the field group
  (`aria-labelledby`, `aria-describedby`). There is no floating label.
- `className` and `style` go on the root; other DOM props (`data-*`,
  `aria-*`, `title`, DOM event handlers) go on the field group.
  There is no `width` prop: size the root with `style` or a class, or set
  `fullWidth` (`boolean`, default `false`) to fill the container's inline
  size with the label and help text (`data-full-width` on the root).
- `size` (`'sm' | 'md' | 'lg'`, default `'md'`) sets the control to 24,
  32 or 40 px tall with the Button metrics; see
  [Theme and sizing](/docs/calendars/platform#theme-and-sizing).
- Direction is inherited (`dir` on an ancestor) or set with `dir`: the popup
  aligns to the inline end and arrow keys mirror in RTL.

<!-- demo: calendar-picker-behavior -->

## Confirm, Now and slots

- `confirm`: choices change a draft until Apply (`reason: 'apply'`); Cancel,
  Escape and an outside press discard it. The default is `true` for time
  columns, date-time ranges and `TimeRangePicker`, and `false` for lists and
  dates.
- `showNowButton` (default `true` on `TimePicker` and a `DatePicker` with a
  time): commits the current value and closes (`reason: 'now'`). On
  `TimeRangePicker` (default `false`) it sets one end.
- `showTodayButton` (default `true` on a `DatePicker` of one day): selects
  today.
- `previewValue` (default `'hover'`): the field shows the option under the
  pointer; `false` keeps the value.
- `renderAction({ action, text, disabled, onClick })` replaces the Today, Now,
  Cancel and Apply buttons. Pass the click event to `onClick`, so that
  `details.source` is known.
- `renderFooter()`, `renderPanel(panel)`: content under the panel, above its
  buttons, or a wrapper around it.
- `placement`: `'bottom-start'`, `'bottom-end'`, `'top-start'`, `'top-end'`.
- `variant` (`'outlined'`, `'filled'`, `'borderless'`, `'underlined'`),
  `warning`, `startAdornment`, `endAdornment` and `triggerIcon` change the
  field.

## Values and events

`onValueChange(value, details)` fires for user changes only, never for a
new `value` prop, so a controlled picker works with any
form library: pass `value`, update it in `onValueChange`, use `onBlur` and
`ref.focus()`. `details.iso` is the form value; zoned date-times also carry
`details.epochMilliseconds`. Instants are read in `timeZone` (an IANA name;
a fixed minute offset could not follow DST).

## Forms

- `name` posts an ISO string, not the displayed text: `YYYY-MM-DD`,
  `YYYY-MM`, `YYYY`, `YYYY-MM-DDTHH:mm[:ss]` (plus the offset when `timeZone`
  is given), `HH:mm[:ss]`. The server parses one format whatever
  the user's locale.
- The form value is a visually hidden `<input>` (not `type="hidden"`), so
  `required` and the custom validity (out of range, unavailable date or time)
  take part in constraint validation; an `invalid` event focuses the first
  segment.
- `invalid`, `errorMessage` and `onInvalid` integrate with your own
  validation.
- Inside a [`Form`](/docs/inputs/form), `validation` takes the `TextField`
  rules (`{ required: [true, 'Pick a date'], validate }`) and checks the
  form value (the ISO string, `''` when empty). Errors show below the field
  as a TextField's do (after the first blur, a change or a submit, by the
  form's `validateOn`; `errorMessage` replaces their text), a submit
  validates the picker with the other fields and focuses the first segment
  when it is the first invalid one, and `Form validationErrors` for its
  `name` show until the value changes. Outside a `Form` the rules do not run.
- A form `reset` restores `defaultValue`; it leaves a controlled `value` to
  its parent (no `onValueChange` fires).

<!-- demo: calendar-picker-validation -->

## Not offered

- Built-in value persistence: store the value yourself
  (`localStorage`, URL) and pass it as `value` or `defaultValue`.
- Remappable keys: the keys follow the WAI-ARIA patterns.
- A popup z-index option: popups use the top layer, above every
  z-index.
- Lifecycle events and methods: use React effects.

## API reference

The API reference for
[`@salmonui/calendars/date-picker`](/docs/reference/calendars/date-picker),
[`@salmonui/calendars/date-range-picker`](/docs/reference/calendars/date-range-picker),
[`@salmonui/calendars/time-picker`](/docs/reference/calendars/time-picker)
and [`@salmonui/calendars/time-range-picker`](/docs/reference/calendars/time-range-picker) lists
every prop, method and type.
