# @salmonui/overlays

## 0.7.0

### Minor Changes

- 0fcb067: Full-screen dialogs (`fullScreen`) pad their content by the safe-area insets (`env(safe-area-inset-*)`) on every edge, and drawers on the edges that touch the screen; the close button moves in with them, and the inline edges follow `dir`. Pages without `viewport-fit=cover` have zero insets and look as before.
- ec6503e: Every open overlay root carries `data-salmon-overlay`, now a documented public contract: `element.closest('[data-salmon-overlay]')` tells whether focus or an event is inside a Salmon popup, menu, dialog or tooltip, and `document.querySelector('[data-salmon-overlay]')` whether one is open, without relying on internal classes such as `.salmon-dropdown-popup`. Before, only the overlays built on the shared popover primitive had it; the Select, Combobox, TreeSelect and Mention popups, the date and time picker popups, menus, Tooltip, Dialog, Drawer and AlertDialog (only while open), the Data Grid popups and dialogs, and the popups, dialogs and tooltips of the charts, Kanban, Pivot Table, Rich Text, Markdown Editor and SidebarMenu now carry it too.
- 78ee60b: Add `Dialog.Spacer` (also `DialogSpacer`, `Drawer.Spacer`, `DrawerSpacer`): a flexible, `aria-hidden` space in `Dialog.Footer` that splits the actions into a start group and an end group, for example Delete at the start and Cancel / Save at the end.
- 3ccadb5: `Dialog.Title` and `Drawer.Title` (and `DialogTitle` / `DrawerTitle`) take `endAdornment` for status next to the title, such as an "Unsaved" badge: it renders after the text in `.salmon-dialog-title-adornment`, spaced from the text by `--salmon-space-3` and between its items by `--salmon-space-2` and centered on the text line. A title too long for its line still wraps, and the adornment moves below it. The adornment is part of the heading, so it is read in the dialog's accessible name. New types `DialogTitleProps` and `DrawerTitleProps`. A title without `endAdornment` renders as before.
- 63e1a1b: `Drawer` takes `fullScreen`, as `Dialog` does: `true` fills the screen whatever `side` and `size` are, and `'mobile'` only below 640 px (the Dialog breakpoint), so a phone gets a full-screen panel without passing an oversized `size`. A full-screen drawer has no border or rounded corners, pads all four edges by the safe-area insets like a full-screen dialog, and still slides in from its side. Drawers without `fullScreen` are unchanged.

### Patch Changes

- 0002615: A `Dialog` or `Drawer` whose `Body` and `Footer` sit inside a `<form>` (or `Form`), as the docs show, no longer breaks when the content is taller than the screen: the body scrolls and the title and footer stay in view. Before, the form grew to its content, the body never scrolled and the dialog clipped its top or its footer.
- Updated dependencies [0394bde]
- Updated dependencies [52eb4a6]
- Updated dependencies [0002615]
- Updated dependencies [0fcb067]
- Updated dependencies [8f9f9e8]
- Updated dependencies [146d682]
- Updated dependencies [ec6503e]
- Updated dependencies [78ee60b]
- Updated dependencies [3ccadb5]
- Updated dependencies [63e1a1b]
  - @salmonui/buttons@0.7.0
  - @salmonui/core@0.7.0

## 0.6.3

### Patch Changes

- @salmonui/buttons@0.6.3
  - @salmonui/core@0.6.3

## 0.6.2

### Patch Changes

- de17b16: Every container draws a subtle edge again (`--salmon-border-subtle`), on the page and inside other containers, in light and dark: Card (and a Card inside a Card), Data Grid with its toolbar, group panel, adaptive bar and pager, Accordion (and a nested Accordion), dashboard panels, inline Menu and Menubar, standalone Listbox and Calendar, the inline color picker panel, Gantt, Scheduler, PDF viewer, Conversation and its attachments, Image editor, Query-builder groups, pivot dialog fieldsets, Kanban columns and cards, File upload items and the Signature pad surface. Surfaces still carry the layering (the gray page, raised content, sunken insets); the 0.6.0 `--salmon-nested-edge` property is gone. Under `prefers-contrast: more` containers keep `--salmon-border-default`.
- 10f150c: Escape closes an open Select, Combobox, TreeSelect or TimePicker popup wherever focus is, not only on the trigger: a popup opened through the controlled `open` prop while focus stays on another control (a button that opened it) closed only on an outside click, and inside a Dialog the same Escape closed the whole Dialog. The popup now takes Escape as the top layer (`onOpenChange(false)` once, reason `escape`), and focus returns to the trigger only when it was inside the popup or lost, so the control that opened it keeps focus.
- e572a4c: Select and TreeSelect draw the option labels that size their trigger as generated content (`::before` with `content: attr(data-label)`) instead of hidden text nodes, so the labels no longer show up in the control's `textContent`, in queries by text (Testing Library or Playwright `getByText` found the placeholder twice), in find in page or in copied text.
- Updated dependencies [de17b16]
- Updated dependencies [bfad54f]
- Updated dependencies [10f150c]
- Updated dependencies [e572a4c]
  - @salmonui/core@0.6.2
  - @salmonui/buttons@0.6.2

## 0.6.1

### Patch Changes

- 825de2d: The adaptive Data Grid's card list shows the page surface (`--salmon-surface-base`) in the 8px gap between cards again, as a grouped list does, instead of a darker `--salmon-surface-sunken` band.
- Updated dependencies [825de2d]
  - @salmonui/core@0.6.1
  - @salmonui/buttons@0.6.1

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
  - @salmonui/buttons@0.6.0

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
- Updated dependencies [71a1b3c]
- Updated dependencies [0b76c99]
  - @salmonui/buttons@0.5.0
  - @salmonui/core@0.5.0

## 0.4.2

### Patch Changes

- @salmonui/buttons@0.4.2
  - @salmonui/core@0.4.2

## 0.4.1

### Patch Changes

- Updated dependencies [93adff7]
  - @salmonui/core@0.4.1
  - @salmonui/buttons@0.4.1

## 0.4.0

### Patch Changes

- Updated dependencies [247647b]
  - @salmonui/core@0.4.0
  - @salmonui/buttons@0.4.0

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

### Patch Changes

- Updated dependencies [d257e0d]
- Updated dependencies [12a8971]
  - @salmonui/core@0.3.0
  - @salmonui/buttons@0.3.0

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
  - @salmonui/buttons@0.2.0
