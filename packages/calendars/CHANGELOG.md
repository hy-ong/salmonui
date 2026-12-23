# @salmonui/calendars

## 0.8.0

### Minor Changes

- 4024166: Calendar and picker additions.
  
  - `Calendar` and `RangeCalendar`: week and quarter selection, `layout="full"` with room for content in the cells, `renderCell`, `renderHeader`, `showYearButtons` and icons for the previous and next buttons.
  - `DateField`: weeks (`2026-W12`) and quarters (`2026-Q1`).
  - `DatePicker`: week and quarter granularities, `presets`, `isTimeDisabled` and `selectionMode="multiple"` with typed entry, removable tags, `renderTag` and `maxVisibleValues`.
  - `DateRangePicker`: time, week and quarter ranges, disabling a single end, and ids and placeholders per end.
  - The pickers take `variant`, `warning`, adornments, `placement`, `container` (the element the popup renders into) and `renderAction`, which replaces the Today, Now, Cancel and Apply buttons.
- 4024166: Date and time picker defaults.
  
  - **Breaking:** every picker shows a clear button while it has a value, a `DatePicker` of one day a Today button, and `DatePicker` and `TimePicker` with a time a Now button. Pass `clearable={false}`, `showTodayButton={false}` or `showNowButton={false}` to leave one out.
  - **Breaking:** `TimePicker` and a `DatePicker` with a time show time columns and commit on Apply. `timePanel="list"` or `timeStep` on `DatePicker`, and `step` on `TimePicker`, keep the time list.
  - **Breaking:** `DateRangePicker` without a time commits on the second date. Pass `confirm` to keep the Apply and Cancel buttons.
  - **Breaking:** `DateRangePicker` swaps a typed or pasted range whose end is before its start, instead of showing an error. `order={false}` accepts such a range as it is.
  - **Breaking:** `renderFooter` content sits above the picker buttons, not below them.
  - The field shows the option under the pointer; `previewValue={false}` keeps showing the value.
- 4024166: New `TimeRangePicker` (`@salmonui/calendars/time-range-picker`): two time fields with one popup, `presets`, `showNowButton`, `allowEmpty`, `placeholderValue` and `order` (`false` allows a range over midnight). A pasted `09:00 - 17:30` fills both ends.
- 4024166: `ConfigProvider` (`@salmonui/core/config`) sets component defaults that are not theme or text for a subtree: `size`, `disabled`, field `variant` (`'outlined'`, `'filled'`, `'borderless'`, `'underlined'`), `renderEmpty`, `popupContainer`, `direction` and `spinnerIndicator`. Providers nest and merge entry by entry; a component's own prop wins, then its group or `Form`, then the nearest provider. `useConfig()` returns the merged values. The Config provider docs page lists which components read each setting.
- 4024166: `Form` can hold the values of its fields.
  
  - **Breaking:** `Form` marks its required fields by default. Pass `requiredMark={false}` to leave the marks out, or `requiredMark={{ optional: '(optional)' }}` to mark the other fields.
  - `useForm` reads, writes, validates, resets and submits a form. `onFinish`, `initialValues`, nested names, `FormList`, `useWatch`, `FormWatch`, `FormProvider` and `ErrorList` build on it, and `preserve` keeps or drops the value of an unmounted field.
  - `Form` takes `layout`, `size`, `disabled` and `scrollToFirstError`.
  - New rules: length, enum, whitespace, transform, warning-only, debounce, validate-first and dependencies.
  - Fields, Select, Combobox, TreeSelect, Listbox, AutoComplete, Cascader, Transfer and the date and time pickers read and write the form's values and take a label `tooltip` and `hasFeedback`; the text fields, dropdowns and pickers also take `warning`.
- 4024166: New `Compact` (`@salmonui/layout/compact`) joins fields, selects, pickers and buttons into one control, with addon cells and a shared `size`. The boxes of the controls read the new `--salmon-control-radius` variable before the `md` radius.
- 4024166: Corner radii follow the nesting level of each component.
  
  - A framed container inside a Card, Dialog, Drawer or Popover (Data Grid, Table, Accordion, Calendar, Listbox, Message, the editors, Gantt, Scheduler, Kanban columns and others) takes the `md` radius instead of repeating the `lg` of its parent, through the new `--salmon-container-radius` variable. Popups and dialogs keep `lg`.
  - Rows of the Select, Combobox and TreeSelect popups, Listbox, TreeView, the Data Grid filter value list and the Pivot Table member list sit 4px from the frame with the `sm` radius, like Menu items; they were square and ran to the frame.
  - Segments of ToggleButtonGroup, the Scheduler view switcher, the QueryBuilder And / Or switch and the Gantt pane switcher, and other inner corners, are concentric with the corner around them.

### Patch Changes

- 4024166: Calendar and picker fixes.
  
  - Calendar: the old range is hidden while a new one is picked, previous and next move the whole window with several months, month and year cells whose day is disabled are disabled, and Today selects the first day of the period in month and year calendars.
  - DateField: typing a year no longer turns February 29 into 28, `00` is no month, day or year, and `autoFocus` works.
  - Pickers: only the first invalid control of a form takes the focus, a form reset clears partly typed segments, a modal sheet with `openOnFocus` no longer reopens itself, and Enter in a time list skips disabled times.
  - A picker without a set width no longer grows when its clear button appears: the room of the button is kept while the picker is empty.
  - DatePicker marks `minTime` and `maxTime` errors on the segments. DateRangePicker pastes ranges in the field format, and order and length errors mark both fields. TimePicker compares values down to its granularity.
- d93df87: Buttons, text and number fields, selects, comboboxes, tree selects, date fields and pickers read their `md` font size from `--salmon-control-font-size-md`, falling back to `--salmon-font-size-md`, the way they read `--salmon-control-height-md` with a fallback. The theme does not set it; a container that sizes the controls placed in it sets it (the Data Grid filter row gives its controls the cells' font size this way, instead of changing the `--salmon-font-size-md` theme token for everything inside the cell). Nothing changes where it is not set.
  
  A single-value Combobox narrower than its input's 4rem plus its buttons (a `renderFilterCell` Combobox in a 160px filter row column) keeps its clear and trigger buttons on its one line; the field wrapped the trigger onto a second line and grew to twice the height. A Combobox whose container sets `--salmon-control-height-md` below 28px (the compact filter row: 27px) keeps that height; its 24px trigger box made it 28px. Chips still wrap as before.
- c4e545b: One set of spacing levels across the components (the new Spacing docs page): 16px page gutter; 12px inset on every side of a framed or filled container and 12px between its groups; 8px between the controls of a row; 4px from a label to its field and 8px from an icon to its text. Within a container every band starts and ends on the same line. Visible changes:
  
  - Data Grid: the pager pads 8px above and below its controls, like the toolbar, so both are 49px tall (the pager was 41px), and its sides use the cells' inline padding (12px, was 8px), so its first button and the page information line up with the header and cell text. The toolbar, group panel, adaptive bar, detail rows and loading row pad their sides with `--salmon-data-grid-cell-padding-inline` (10px under compact density, in line with the cells; it was 12px at both densities), toolbar items and pager buttons with the control padding. Toolbar items, group chips and filter-builder controls are 8px apart (were 4px), an icon is 8px from its label (was 4px), and a checkbox or radio 8px from its label in the filter menu and column chooser (was 2px or 4px). Dialog popovers (filter menu, column chooser, filter builder, date picker) pad 12px (was 4px); their action rows are 8px apart and 12px below the fields; the edit dialog spaces fields 12px apart with 4px from label to editor.
  - Dialog and Drawer: the parts share the 12px inset; title to body and body to footer are 12px (were 8px and 12px), title to description 4px, footer buttons 8px apart (were 4px).
  - A Stack, Grid or FormRenderer without its own gap spaces its children 12px apart inside a Card body, a Dialog or Drawer body, a Popover, a TabPanel, an Accordion panel and a Dashboard panel (was 16px), through the new `--salmon-group-gap` variable; on the page it stays 16px and a Stack directly inside a Container keeps the gutter. Card actions are 8px apart (were 4px).
  - Fields: a label is 4px from its control, and a control from its description or error (was 2px), in TextField and the other Inputs fields, Select, Combobox, the date and time pickers, CheckboxGroup and RadioGroup legends, and the field labels of the Data Grid, Gantt, Scheduler, Kanban, Pivot Table, Markdown editor, image editor and signature pad dialogs and panels.
  - Button: an icon is 8px from the text (was 6px; 4px at `sm`, 8px at `lg` as before). TagGroup: tags 8px apart (was 6px) with 8px inline padding (was 10px). Badge `dot`: 4px from the dot to the text (was 6px).
  - Tabs in a container: a TabPanel inside a Card body, a Dialog or Drawer body, a Popover, an Accordion panel, a Dashboard panel or another TabPanel adds no padding (was 12px on every side), so its content lines up with the container's title and tab list on the 12px inset and the container's padding is the space below it; it keeps 12px from the tab list as a margin. Containers say so through the new `--salmon-parent-inset` variable. A Data Grid in a `TabPanel fill` in a Drawer or Dialog now sits on the inset with its pager 12px above the footer buttons (was 24px). Tabs on the page are unchanged.
  - Accordion: 12px inline padding in the header and the panel and 12px below the panel content (was 16px). Message: 12px on every side (was 10px by 12px), icon to text 8px (was 10px). Toast: icon to text 8px (was 10px), actions 8px apart (was 6px). Popover: title to content 12px, title to description 4px (was 2px), description to content 12px (was 4px).
  - Side menu: icon to label 8px (was 10px); a submenu level indents 24px (was 26px) so it still starts under the parent's label; the group heading inset is the item inset plus the item padding (20px, unchanged).
  - The standalone Pager pads 8px by 12px like the Data Grid pager. Calendar, the picker popups, the color picker, inline edit popover, Scheduler date popup, inline assist panel, image editor panel, QueryBuilder groups, FileUpload drop zone and Dashboard panels pad 12px (were 8px or 4px); the Pivot Table dialog pads 12px (was 16px). Gantt and Scheduler toolbars pad 8px by 12px with 8px between controls (were 4px by 8px and 4px). Action rows of the pickers, the date range picker, color picker, inline edit, Markdown and rich text dialogs, Kanban and Scheduler editors, signature pad, file upload toolbar, stock chart toolbar and Pivot Table toolbars are 8px apart (were 4px).
  - Tooltips of charts, sparklines, Gantt, Scheduler and Kanban use the Tooltip's 4px by 8px padding; the Slider value label and the Rating tooltip 2px by 8px (were 2px by 6px). Chat: message bubbles pad 8px by 12px (were 6px by 10px), suggestions and the footer 8px by 12px (were 6px by 12px), icon to label 8px (was 6px).
- Updated dependencies [4024166]
- Updated dependencies [4024166]
- Updated dependencies [fccd4f8]
- Updated dependencies [f54f3d6]
- Updated dependencies [d93be0c]
- Updated dependencies [e6ea8e9]
- Updated dependencies [4024166]
- Updated dependencies [4024166]
- Updated dependencies [4024166]
- Updated dependencies [4024166]
- Updated dependencies [4024166]
- Updated dependencies [4024166]
- Updated dependencies [4024166]
- Updated dependencies [c4e545b]
- Updated dependencies [93cb4b0]
  - @salmonui/core@0.8.0

## 0.7.0

### Minor Changes

- 146d682: Add `fullWidth` (output as `data-full-width`): the control fills the inline size of its container. On `Button`; on the text-entry fields of `@salmonui/inputs` (`TextField`, `TextArea`, `NumberField`, `MaskedField`, `ColorField`); on `Select`, `Combobox` and `TreeSelect`; and on the pickers and fields of `@salmonui/calendars` (`DatePicker`, including its date-time granularities, `TimePicker`, `DateRangePicker`, `DateField`, `TimeField`), where a labelled field fills the width with its control. Without it every control keeps its own width. QueryBuilder passes `fullWidth` in `editorProps.value` to its text, number, date, select and combobox editors.
- ec6503e: Every open overlay root carries `data-salmon-overlay`, now a documented public contract: `element.closest('[data-salmon-overlay]')` tells whether focus or an event is inside a Salmon popup, menu, dialog or tooltip, and `document.querySelector('[data-salmon-overlay]')` whether one is open, without relying on internal classes such as `.salmon-dropdown-popup`. Before, only the overlays built on the shared popover primitive had it; the Select, Combobox, TreeSelect and Mention popups, the date and time picker popups, menus, Tooltip, Dialog, Drawer and AlertDialog (only while open), the Data Grid popups and dialogs, and the popups, dialogs and tooltips of the charts, Kanban, Pivot Table, Rich Text, Markdown Editor and SidebarMenu now carry it too.

### Patch Changes

- 8f9f9e8: Opening a `Dialog`, `Drawer`, `Popover` or another focus-managing overlay under React `StrictMode` in development no longer moves focus out to the trigger and back in. Before, StrictMode's extra effect cleanup closed the overlay and returned focus, so a required field with `data-autofocus` in a `Form` was blurred and showed its required error before any input. The same applies to the date picker sheet (`popupMode="modal"`) and the Data Grid edit dialog. Closing an overlay still returns focus to the element that opened it.
- Updated dependencies [0002615]
- Updated dependencies [0fcb067]
- Updated dependencies [8f9f9e8]
- Updated dependencies [ec6503e]
- Updated dependencies [78ee60b]
- Updated dependencies [3ccadb5]
- Updated dependencies [63e1a1b]
  - @salmonui/core@0.7.0

## 0.6.3

### Patch Changes

- @salmonui/core@0.6.3

## 0.6.2

### Patch Changes

- de17b16: Every container draws a subtle edge again (`--salmon-border-subtle`), on the page and inside other containers, in light and dark: Card (and a Card inside a Card), Data Grid with its toolbar, group panel, adaptive bar and pager, Accordion (and a nested Accordion), dashboard panels, inline Menu and Menubar, standalone Listbox and Calendar, the inline color picker panel, Gantt, Scheduler, PDF viewer, Conversation and its attachments, Image editor, Query-builder groups, pivot dialog fieldsets, Kanban columns and cards, File upload items and the Signature pad surface. Surfaces still carry the layering (the gray page, raised content, sunken insets); the 0.6.0 `--salmon-nested-edge` property is gone. Under `prefers-contrast: more` containers keep `--salmon-border-default`.
- 10f150c: Escape closes an open Select, Combobox, TreeSelect or TimePicker popup wherever focus is, not only on the trigger: a popup opened through the controlled `open` prop while focus stays on another control (a button that opened it) closed only on an outside click, and inside a Dialog the same Escape closed the whole Dialog. The popup now takes Escape as the top layer (`onOpenChange(false)` once, reason `escape`), and focus returns to the trigger only when it was inside the popup or lost, so the control that opened it keeps focus.
- 93058fe: The full-screen picker sheet (`popupMode="modal"`) now focuses the selected day when it opens, also in production builds, and closing it returns focus to the field or its trigger instead of leaving it on the page body.
- e572a4c: Select and TreeSelect draw the option labels that size their trigger as generated content (`::before` with `content: attr(data-label)`) instead of hidden text nodes, so the labels no longer show up in the control's `textContent`, in queries by text (Testing Library or Playwright `getByText` found the placeholder twice), in find in page or in copied text.
- Updated dependencies [de17b16]
- Updated dependencies [10f150c]
- Updated dependencies [e572a4c]
  - @salmonui/core@0.6.2

## 0.6.1

### Patch Changes

- 825de2d: The adaptive Data Grid's card list shows the page surface (`--salmon-surface-base`) in the 8px gap between cards again, as a grouped list does, instead of a darker `--salmon-surface-sunken` band.
- Updated dependencies [825de2d]
  - @salmonui/core@0.6.1

## 0.6.0

### Minor Changes

- f4ca18c: Surfaces follow Apple's grouped model instead of outlines: layers come from background color, not borders.
  
  - Light `--salmon-surface-base` is now a light gray (`#f3f4f8`, was white): the page and window layer. Content and controls sit on `--salmon-surface-raised` (white); popups on `--salmon-surface-overlay`. `--salmon-surface-sunken` and `--salmon-surface-disabled` move a step darker (`#e3e5e9`). Dark keeps its base / raised / overlay steps. `--salmon-border-strong` and `--salmon-text-placeholder` sit at exactly 4.5:1 (light `#6f7074`), `--salmon-border-default` at 3:1 (`#8c8d91`).
  - Fields, triggers, checkboxes, grid cells, editors, chart plot areas and other content use `surface-raised` instead of `surface-base`; only page-level backgrounds (SidebarLayout, Kanban's board) keep `surface-base`.
  - Containers draw no outline: Card, Data Grid (and its toolbar, group panel, adaptive bar, pager), Accordion, dashboard panels, inline Menu and Menubar, standalone Listbox and Calendar, Gantt, Scheduler, PDF viewer, Conversation, Image editor, Query-builder groups and pivot dialogs keep a transparent border (drawn in forced colors) and a raised surface; nested containers use `surface-sunken`. Inside another raised container (Card, Dialog, Drawer, Popover, dashboard panel, a Data Grid detail, an Accordion panel) they draw `--salmon-border-subtle`, so white on white keeps an edge. Under `prefers-contrast: more` they draw `--salmon-border-default`.
  - Neutral buttons (Button's neutral solid and the buttons inside components) are a gray fill without an outline (`--salmon-text-primary` at 10 %, 14 % on hover, 18 % pressed); outline buttons keep their 3:1 border.
  - Segmented controls (attached ToggleButtonGroup, Scheduler's view switcher, Gantt's narrow pane switch, QueryBuilder's And / Or) are a gray track with a lightly shadowed `surface-overlay` selected segment (white in light, a clear step up in dark); under `prefers-contrast: more` only the selected segment is outlined; forced colors mark it with Highlight.
  - Fields keep their 3:1 border and focus; popups keep their subtle edge and shadow; the table header line stays a 3:1 boundary.

### Patch Changes

- Updated dependencies [f4ca18c]
  - @salmonui/core@0.6.0

## 0.5.0

### Minor Changes

- 0b76c99: Visual refresh: lighter borders, softer elevation, larger radii and one focus style.
  
  - `--salmon-border-default` now sits at exactly 3:1 against the surfaces (light `#909195`, was `#727376`), so inputs keep a WCAG 1.4.11 boundary without a dark frame and the `--salmon-border-strong` hover is visible again. High-contrast tokens are unchanged.
  - Borders come in three tiers: none (ghost and toolbar buttons, list rows, menu items, tabs), `--salmon-border-subtle` (containers, overlays, separators, table lines, non-outline buttons) and `--salmon-border-default` (fields, select triggers, checkboxes, outline buttons, the splitter handle). Dialog, Accordion, Gantt, Scheduler, PDF viewer, Conversation, editor dialogs, inline menus, listboxes, dashboard panels and tab lists move to the subtle tier; the header-to-body line of tables (Data Grid, Gantt, Scheduler, the Combobox grid) stays a 3:1 boundary (4.5:1 in high contrast).
  - Dialogs, drawers and editor or grid dialogs use `--salmon-surface-raised` (was `--salmon-surface-overlay`), so a Select, Menu or Popover opened inside one stays a step lighter in dark, where shadows do not show. Light is unchanged (both are white).
  - `--salmon-shadow-md` and `--salmon-shadow-lg` become two-layer shadows; anchored popups use `md`, dialogs, drawers, sheets and toasts `lg`. `--salmon-radius-md` is 8px (was 6px) and `--salmon-radius-lg` 12px (was 10px).
  - Fields (TextField, Select, TreeSelect, Combobox, pickers, DateField, OTP, editors and the inputs inside grids and dialogs) show focus as one selected-color edge (border plus ring at -1px) instead of a ring outside a gray border, and darken their border on hover. Standalone controls use the ring outside the element; items inside containers use it inside. Interactive parts that had no focus style get one.

### Patch Changes

- 71a1b3c: Floating panels (Select, Combobox, TreeSelect and Mention popups, Menu popups, Popover, date and color picker popups, and the scheduler, rich text, inline edit, data grid, text suggest, inline assist and Gantt popups) draw their outline with `--salmon-border-subtle` instead of the input-strength `--salmon-border-default`, matching Toast; the elevation shadow carries the separation. Card uses the subtle border too: it is a container, not a control. Inline menus, inputs and buttons keep their borders.
- Updated dependencies [0b76c99]
  - @salmonui/core@0.5.0

## 0.4.2

### Patch Changes

- 25bdcb8: DateRangePicker: with `allowEmpty`, a single click in the popup chooses an open-ended range (Apply commits it; with `confirm={false}` closing the popup does), so "from" or "until" ranges no longer need typing.
  
  The calendar announces that single day as the end date when it ends the range (new `calendar.rangeEndSelected` locale key, translated in every locale), and picker popups dismissed by Escape or Tab report `source: 'keyboard'` instead of `'pointer'`.
- @salmonui/core@0.4.2

## 0.4.1

### Patch Changes

- Updated dependencies [93adff7]
  - @salmonui/core@0.4.1

## 0.4.0

### Minor Changes

- a973ded: `DateRangePicker` takes `allowEmpty: [start, end]` for open-ended ranges
  ("from 2026-01-01 onward", "until 2026-12-31"). An end allowed empty
  carries `null` in the value (typed by `DateRangeValue`), posts `''` in a
  form, and is not asked for by `required`. The default `[false, false]`
  keeps today's behavior.

### Patch Changes

- Updated dependencies [247647b]
  - @salmonui/core@0.4.0

## 0.3.0

### Minor Changes

- d257e0d: Form, dialog and toast fixes found while moving an application from antd.
  
  **Changed behavior**
  
  - A modal `Dialog` or `Drawer` without `keepMounted` now renders into the
    nearest `[dir]` element, theme scope or `body` after hydration, so a
    dialog opened inside a `<form>` no longer nests its form in it. A submit
    button inside the dialog no longer submits an outer form, and CSS that
    reaches a dialog through its old ancestors (`.page .salmon-dialog-body`)
    no longer matches. The server markup is unchanged.
  - A form reset now leaves a controlled value to its parent, as the form
    docs describe: TextField, MaskedField, NumberField, OtpField, Checkbox,
    Switch, CheckboxGroup, RadioGroup, Rating, Slider, ColorPicker,
    ColorField, ColorSwatchPicker, ColorArea, ColorSlider, SignaturePad,
    Select, Combobox, TreeSelect, Listbox, DatePicker, DateRangePicker,
    TimePicker, ToggleButton, ToggleButtonGroup, TagGroup, MarkdownEditor and
    QueryBuilder no longer call their change callback with reason `reset`
    while controlled. Uncontrolled ones still restore their default, and
    QueryBuilder's `api.reset()` still proposes it. A multiple Select,
    Combobox or TreeSelect keeps submitting its values after a reset.
  - After a pointer press moves focus out of a field, its blur error shows on
    the release of that press, so the press still lands on the element under
    the pointer. Keyboard blurs show errors at once as before.
  
  **New**
  
  - `Select`, `Combobox`, `DatePicker`, `DateRangePicker` and `TimePicker`
    take `validation`. A `Form` runs their rules with those of the inputs
    fields, so all errors show together and the first invalid field takes
    focus.
  - A `validation.required` rule marks the field required (`aria-required`
    and the required mark) without a separate `required`. The required mark
    also covers Rating, RadioGroup, Slider and SignaturePad (a new
    `data-required` root attribute) and the date and time pickers, whose
    segments carry `aria-required`.
  - QueryBuilder passes `validation` to its Select and Combobox editors.
  
  **Fixes**
  
  - The toaster stays above modal dialogs opened after it.
  - The `Pager` lays out its parts in one row, so its gap applies.
  - A `Field` around an element without `setCustomValidity` no longer throws
    when a custom rule fails.
  - A `DataGrid` with `renderRow` no longer warns in development about its
    built-in empty row or the spacer before frozen top rows.
- 12a8971: Locale packs move to a new package, `@salmonui/locales`, with one entry per
  locale.
  
  **BREAKING CHANGE: `@salmonui/core/locale/zh-TW` is removed.** Install
  `@salmonui/locales` and change the import path. The pack is now
  named after its CLDR locale, `zh-Hant`, so its catalog export is `zhHant`;
  `locale` and the family exports keep their names:
  
  ```diff
  - import { zhTW } from '@salmonui/core/locale/zh-TW';
  + import { zhHant } from '@salmonui/locales/zh-Hant';
  ```
  
  `LocaleProvider`, `useLocale` and the types stay in `@salmonui/core/locale`.
  `@salmonui/core` no longer contains a locale pack.
  
  **Locale packs**
  
  - `@salmonui/locales/<tag>` has the packs of the CLDR locales whose
    translation is complete, now including `en` and `zh-Hant`. Locales without
    wording of their own share the text of their CLDR parent.
  - `LocalePack`, from `@salmonui/locales/en`, checks a complete pack of your
    own (`satisfies LocalePack`).
  - `zhHant` has the new keys below. `zhHant.kanban.position` and
    `zhHant.kanban.addCard` are now `{ withLane, withoutLane }` objects instead
    of strings; code that reads them as strings must handle both.
  
  **Types**
  
  - `LocaleCatalog` is now an interface that each package extends with its
    families; import it as before. Once a component's types are loaded, keys
    and values the provider did not check before can become compile errors,
    including `undefined` keys under `exactOptionalPropertyTypes`.
  - An application family with the name of a Salmon UI family (such as
    `message` or `button`) must match its type. Other families, partial
    overrides, spreads and complete packs still work.
  - `LocaleCatalog[family]` is a concrete type once its package is loaded,
    not always `object | undefined`. As an interface, `LocaleCatalog` may no
    longer be assignable to types such as `Record<string, unknown>`.
  - New `StrictLocaleCatalog` (`@salmonui/core/locale`) also finds misspelled
    families and, for `dataGrid` and `queryBuilder`, misspelled keys.
  - New exported types: `TagGroupLocaleText`, `ButtonLocaleText`,
    `ColorAreaLocaleText`, `ColorFieldLocaleText`,
    `ColorSwatchPickerLocaleText`, `RangeSelectorText`, `StockChartText`,
    `SparklineText`, `BarcodeText` and `KanbanLaneText`.
  - These texts now also take plural forms, so code that reads their types as
    strings may need a change: three keys of `RichTextEditorLocaleText`
    (`matches`, `characters`, `charactersOf`), the count messages of Kanban,
    PivotTable and FileUpload, `OtpFieldLocaleText.incomplete`,
    `RatingLocaleText.item`, `TreeViewLocaleText.moved` and the length
    validation messages. The keys of `QueryBuilderLocaleText` besides the
    built-in ones are `LocaleMessage` too.
  - A complete `RichTextEditorLocaleText` or `KanbanLocaleText` object, or a
    complete `Record<GanttLocaleKey, ...>` (`dependentLabel`,
    `criticalLabel`, `tooltipLine`), needs the new keys. The new recurrence
    keys are optional.
  - Other new API: the Kanban `locale` prop, `PivotToSeriesOptions.localeText`
    and the `code` and `params` of `PivotFormulaError`.
  
  **Text**
  
  - More component text can be set with props and `LocaleProvider`: chart
    kinds, summaries, announcements and data tables, stock chart indicators
    and periods, Sparkline (`sparkline`), the barcode components (`barcode`,
    with new `localeText` and `locale` props), the Button loading text
    (`button`), and more of Kanban, PivotTable, the rich text editors and the
    inputs. The default English text does not change.
  - PivotTable text now includes aggregate names, operators, date parts,
    formula errors, and the blank, out-of-range and total labels. Kanban count messages take plural forms, and `position` and
    `addCard` also `{ withLane, withoutLane }`, a sentence each for boards
    with and without swimlanes.
  - Plural forms can have an `'=1'` form for exactly 1 in every language
    (`one` also covers 21 in Russian). The Data Grid, Pager, Listbox, charts
    and barcodes do not support it.
  - DateRangePicker `tooShort` and `tooLong`, Scheduler `minLength` and
    `maxLength`, the QueryBuilder length messages and TreeView `moved` (with
    the new `{count}`) choose a plural form by their number.
  - Recurrence summaries can have whole sentences for the last day
    (`monthlyOnLastDay`, `yearlyOnLastDay`) and a single date
    (`yearlyOnDate`), and ordinals that agree with the weekday
    (`ordinalSunday` ... `ordinalSaturday`, used as `{ordinalWeekday}`).
    Empty ones compose the summary as before.
  - QueryBuilder summaries change case by the rules of the locale, so with
    `locale="tr"` and English text `In` becomes `ın`. `{operatorLabel}` in
    `summaryRule` keeps the case of the label.
  - Gantt durations show the digits and decimals of the locale. Durations
    that could be typed before still can.
  - HeatMap, TreeMap, SankeyChart and GeoMap summaries now use the chart name
    from `text`. The automatic name of a chart also ends at `。`, `।` and `۔`,
    so a custom `description` in those scripts can give a shorter name.
  
  **Calendars**
  
  - The date pickers, Scheduler, RecurrenceEditor and Gantt use the Gregorian
    calendar by default in every language, also in `th` and `fa`. `calendar`,
    `dateFormat.calendar` and the `-u-ca-` extension still choose another one.
  - Month names of recurrence rules are always Gregorian, also with an
    explicit `calendar`, because the rules use ISO months.
  - The Scheduler's single-day title, date popup and editor follow `calendar`.
  
  **Fixes**
  
  - `@salmonui/rich-text`: the built-in emoji list has the right characters
    again. Broken characters already saved in documents are not converted.

### Patch Changes

- Updated dependencies [d257e0d]
- Updated dependencies [12a8971]
  - @salmonui/core@0.3.0

## 0.2.0

### Minor Changes

- 3a5e9f5: Salmon UI 0.2.0 splits the React components into one package per category.
  The 0.1.0 packages were unpublished; 0.2.0 is the first release of this
  layout.
  
  **Breaking changes**
  
  - `@salmonui/react` is removed. Import every family from its category
    package: `@salmonui/<package>/<family>` (for example
    `@salmonui/buttons/button`, `@salmonui/inputs/text-field`), or
    `@salmonui/<package>` for a single-family package (`@salmonui/data-grid`,
    `@salmonui/kanban`, `@salmonui/gantt`, ...). There is no aggregate entry.
  - The theme moves to `@salmonui/core`: `ThemeProvider` from
    `@salmonui/core/theme`, `ThemeStyle` and `createThemeCss` from
    `@salmonui/core/server`.
  - Import `@salmonui/core/styles.css` once per application (the theme
    variables) plus each family's `styles.css`, which carries the rules of
    everything the family renders, from its package or another one. The PDF
    viewer also needs `@salmonui/buttons/button/styles.css`, and the overlay
    presentation of `SidebarLayout` `@salmonui/overlays/drawer/styles.css`.
  - `@salmonui/data-grid-core` is removed: the framework-agnostic engine is
    `@salmonui/data-grid/engine` (every former subpath under `/engine/*`, the
    server export at `/engine/export-server`), and the neutral data, query,
    validation, formatting, date, virtual-scroll and export model modules are
    `@salmonui/core/data`, `/validation`, `/format`, `/dates`, `/virtual` and
    `/export-model`.
  - `@salmonui/data-grid-export` is replaced by `@salmonui/export`, a
    zero-dependency package without a root entry: `/xlsx`, `/pdf`,
    `/graphics`, `/image`, `/ics`, `/pivot`, `/gantt` and `/blob`. It is an
    optional peer of `@salmonui/data-grid`, needed only by
    `/engine/export-server`.
  - `DataGridQuery` and `DataGridDataSource` are renamed to the neutral
    `DataQuery` and `DataSource`.
  
  **Packages**
  
  `@salmonui/core`, `@salmonui/data` and `@salmonui/export`, and the component
  packages `@salmonui/buttons`, `@salmonui/notifications`,
  `@salmonui/calendars`, `@salmonui/dropdowns`, `@salmonui/kanban`,
  `@salmonui/data-grid`, `@salmonui/overlays`, `@salmonui/layout`,
  `@salmonui/navigation`, `@salmonui/inputs`, `@salmonui/query-builder`,
  `@salmonui/charts`, `@salmonui/chat`, `@salmonui/editors`,
  `@salmonui/pivot-table`, `@salmonui/scheduler`, `@salmonui/gantt`,
  `@salmonui/rich-text` and `@salmonui/pdf-viewer`. Each depends only on the
  packages it composes (exact-pinned); only `@salmonui/rich-text` (ProseMirror,
  opt-in Yjs) and `@salmonui/pdf-viewer` (pdf.js) carry third-party runtime
  dependencies.
  
  `@salmonui/mcp` is new: a zero-dependency Model Context Protocol server for
  coding agents (`claude mcp add salmonui -- npx -y @salmonui/mcp`) that lists
  the components, searches the docs, returns component APIs and demo sources
  and checks `@salmonui/*` imports, from an offline index of the same version.
  
  All published packages share one fixed version and are released together;
  every `@salmonui/*` package of an application must resolve to the same
  version (`@salmonui/core` warns in development when a second copy loads).
  This is a pre-1.0 release: until 1.0.0, a minor version may contain breaking
  changes, and its changelog says so.

### Patch Changes

- Updated dependencies [3a5e9f5]
  - @salmonui/core@0.2.0
