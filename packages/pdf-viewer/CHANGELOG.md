# @salmonui/pdf-viewer

## 0.7.0

### Patch Changes

- Updated dependencies [0394bde]
- Updated dependencies [52eb4a6]
- Updated dependencies [0002615]
- Updated dependencies [0fcb067]
- Updated dependencies [8f9f9e8]
- Updated dependencies [146d682]
- Updated dependencies [d5c6e68]
- Updated dependencies [b0ee162]
- Updated dependencies [dedd030]
- Updated dependencies [ec6503e]
- Updated dependencies [78ee60b]
- Updated dependencies [3ccadb5]
- Updated dependencies [63e1a1b]
  - @salmonui/buttons@0.7.0
  - @salmonui/core@0.7.0
  - @salmonui/overlays@0.7.0
  - @salmonui/navigation@0.7.0

## 0.6.3

### Patch Changes

- @salmonui/buttons@0.6.3
  - @salmonui/core@0.6.3
  - @salmonui/navigation@0.6.3
  - @salmonui/overlays@0.6.3

## 0.6.2

### Patch Changes

- de17b16: Every container draws a subtle edge again (`--salmon-border-subtle`), on the page and inside other containers, in light and dark: Card (and a Card inside a Card), Data Grid with its toolbar, group panel, adaptive bar and pager, Accordion (and a nested Accordion), dashboard panels, inline Menu and Menubar, standalone Listbox and Calendar, the inline color picker panel, Gantt, Scheduler, PDF viewer, Conversation and its attachments, Image editor, Query-builder groups, pivot dialog fieldsets, Kanban columns and cards, File upload items and the Signature pad surface. Surfaces still carry the layering (the gray page, raised content, sunken insets); the 0.6.0 `--salmon-nested-edge` property is gone. Under `prefers-contrast: more` containers keep `--salmon-border-default`.
- 10f150c: Escape closes an open Select, Combobox, TreeSelect or TimePicker popup wherever focus is, not only on the trigger: a popup opened through the controlled `open` prop while focus stays on another control (a button that opened it) closed only on an outside click, and inside a Dialog the same Escape closed the whole Dialog. The popup now takes Escape as the top layer (`onOpenChange(false)` once, reason `escape`), and focus returns to the trigger only when it was inside the popup or lost, so the control that opened it keeps focus.
- e572a4c: Select and TreeSelect draw the option labels that size their trigger as generated content (`::before` with `content: attr(data-label)`) instead of hidden text nodes, so the labels no longer show up in the control's `textContent`, in queries by text (Testing Library or Playwright `getByText` found the placeholder twice), in find in page or in copied text.
- Updated dependencies [de17b16]
- Updated dependencies [bfad54f]
- Updated dependencies [10f150c]
- Updated dependencies [a50b534]
- Updated dependencies [e572a4c]
  - @salmonui/core@0.6.2
  - @salmonui/buttons@0.6.2
  - @salmonui/overlays@0.6.2
  - @salmonui/navigation@0.6.2

## 0.6.1

### Patch Changes

- 825de2d: The adaptive Data Grid's card list shows the page surface (`--salmon-surface-base`) in the 8px gap between cards again, as a grouped list does, instead of a darker `--salmon-surface-sunken` band.
- Updated dependencies [825de2d]
  - @salmonui/core@0.6.1
  - @salmonui/buttons@0.6.1
  - @salmonui/overlays@0.6.1
  - @salmonui/navigation@0.6.1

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
  - @salmonui/overlays@0.6.0
  - @salmonui/navigation@0.6.0

## 0.5.0

### Minor Changes

- 0b76c99: Visual refresh: lighter borders, softer elevation, larger radii and one focus style.
  
  - `--salmon-border-default` now sits at exactly 3:1 against the surfaces (light `#909195`, was `#727376`), so inputs keep a WCAG 1.4.11 boundary without a dark frame and the `--salmon-border-strong` hover is visible again. High-contrast tokens are unchanged.
  - Borders come in three tiers: none (ghost and toolbar buttons, list rows, menu items, tabs), `--salmon-border-subtle` (containers, overlays, separators, table lines, non-outline buttons) and `--salmon-border-default` (fields, select triggers, checkboxes, outline buttons, the splitter handle). Dialog, Accordion, Gantt, Scheduler, PDF viewer, Conversation, editor dialogs, inline menus, listboxes, dashboard panels and tab lists move to the subtle tier; the header-to-body line of tables (Data Grid, Gantt, Scheduler, the Combobox grid) stays a 3:1 boundary (4.5:1 in high contrast).
  - Dialogs, drawers and editor or grid dialogs use `--salmon-surface-raised` (was `--salmon-surface-overlay`), so a Select, Menu or Popover opened inside one stays a step lighter in dark, where shadows do not show. Light is unchanged (both are white).
  - `--salmon-shadow-md` and `--salmon-shadow-lg` become two-layer shadows; anchored popups use `md`, dialogs, drawers, sheets and toasts `lg`. `--salmon-radius-md` is 8px (was 6px) and `--salmon-radius-lg` 12px (was 10px).
  - Fields (TextField, Select, TreeSelect, Combobox, pickers, DateField, OTP, editors and the inputs inside grids and dialogs) show focus as one selected-color edge (border plus ring at -1px) instead of a ring outside a gray border, and darken their border on hover. Standalone controls use the ring outside the element; items inside containers use it inside. Interactive parts that had no focus style get one.

### Patch Changes

- Updated dependencies [71a1b3c]
- Updated dependencies [0b76c99]
  - @salmonui/buttons@0.5.0
  - @salmonui/overlays@0.5.0
  - @salmonui/core@0.5.0
  - @salmonui/navigation@0.5.0

## 0.4.2

### Patch Changes

- @salmonui/buttons@0.4.2
  - @salmonui/core@0.4.2
  - @salmonui/navigation@0.4.2
  - @salmonui/overlays@0.4.2

## 0.4.1

### Patch Changes

- Updated dependencies [93adff7]
  - @salmonui/core@0.4.1
  - @salmonui/buttons@0.4.1
  - @salmonui/navigation@0.4.1
  - @salmonui/overlays@0.4.1

## 0.4.0

### Patch Changes

- Updated dependencies [247647b]
  - @salmonui/core@0.4.0
  - @salmonui/buttons@0.4.0
  - @salmonui/navigation@0.4.0
  - @salmonui/overlays@0.4.0

## 0.3.0

### Patch Changes

- Updated dependencies [d257e0d]
- Updated dependencies [12a8971]
  - @salmonui/core@0.3.0
  - @salmonui/overlays@0.3.0
  - @salmonui/navigation@0.3.0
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
  - @salmonui/overlays@0.2.0
  - @salmonui/navigation@0.2.0

## 0.1.0

### Minor Changes

- dd33245: First public release of Salmon UI, version 0.1.0: the full curated component
  catalog for React 19+ (Data Grid, buttons, calendars, chat, data
  visualization, dropdowns, editors, inputs, layout, navigation,
  notifications, Pivot Table).
  
  - `@salmonui/data-grid-core`: framework-agnostic Data Grid engine (store,
    compiled columns keyed by stable `columnId`, stable row ids, row model,
    query pipeline); zero runtime dependencies, no React, no DOM globals.
  - `@salmonui/data`: data sources over the Salmon UI JSON protocol (remote,
    live, offline, cursor and infinite paging, cache, dedupe, retry, optimistic
    writes, state storage); zero dependencies.
  - `@salmonui/react`: the React 19 components, one subpath and one
    self-contained stylesheet per family (`DataGrid` at
    `@salmonui/react/data-grid`, plus buttons, inputs, dropdowns, calendars and
    Scheduler, navigation, layout, notifications, data visualization, Pivot
    Table, chat and AI components and more), the colors-only theme provider and
    server-safe theme styles; plain CSS, SSR-first and React Compiler
    compatible.
  - `@salmonui/data-grid-export`: XLSX, PDF and ICS writers for Data Grid,
    charts, Pivot Table and Scheduler.
  - `@salmonui/rich-text`: `RichTextEditor`, `BlockEditor` and `RichTextContent`
    on one ProseMirror engine (lazy), with opt-in Yjs collaboration at
    `@salmonui/rich-text/collab`.
  - `@salmonui/pdf-viewer`: `PdfViewer` on pdf.js (lazy engine and module
    worker): virtualized pages, thumbnails, bookmarks, find, print, text markup
    annotations, form filling and save.
  
  All published packages share one fixed version and are released together.
  This is a pre-1.0 release: until 1.0.0, a minor version may contain breaking
  changes, and its changelog says so.

### Patch Changes

- Updated dependencies [dd33245]
  - @salmonui/data-grid-core@0.1.0
  - @salmonui/react@0.1.0
