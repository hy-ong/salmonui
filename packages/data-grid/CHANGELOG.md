# @salmonui/data-grid

## 0.7.0

### Minor Changes

- 3a595fa: DataGrid: three column and toolbar additions.
  
  - Toolbar items take `tone: 'primary'` to mark the main action: the item renders `data-tone="primary"` and is drawn as a filled primary button with the theme colors a `@salmonui/buttons` Button with `tone="primary"` uses (rest, hover, pressed, disabled; a loading item keeps its fill). Its overflow menu entry is unchanged.
  - Column `overflow` takes `'wrap'`: that column's text wraps as with the grid `textWrap: 'both'`. Its cells (`data-clip="wrap"`) get the same wrapping, block inset and exceptions (editors, command buttons, tree cells) as grid-level content wrap, and any `'wrap'` column turns on measured row heights when the grid mounts; its header text wraps within the header height.
  - Visual change: every cell (data, aggregate, group caption, row number) now uses tabular (equal-width) figures, `font-variant-numeric: tabular-nums`, so numbers, times and dates line up down a column. Proportional digits in cells become slightly wider or narrower.
- 3cf7f26: DataGrid: column `maxLines` caps wrapped cell text (`overflow: 'wrap'`, or the grid `textWrap` `'content'` / `'both'`). Text longer than that many lines ends in an ellipsis, hovering a cut-off cell shows its full text as the tooltip (`title`, as `ellipsisWithTooltip` does), and measured rows grow no taller than the limit. Editors, tree cells, the header and text that does not wrap are unchanged.
- 61a6c31: DataGrid: cells of measured rows (`estimatedRowHeight`, content `textWrap`, `overflow: 'wrap'` columns, `renderRow`) take the same block inset as text-wrapped cells, so content that grows to several lines, such as a `renderCell` whose badges or text break into lines, no longer touches the row lines. A row of one text line keeps the row height. Visual change: rows of measured grids whose content spans several lines, or is taller than one text line (a control in `renderCell`), become taller by that inset; built-in editors, command buttons, tree cells, group captions and detail rows are unchanged.
- 262e96d: DataGrid: `minHeight` (px or a CSS length) keeps a percentage-`height` grid, toolbar and pager included, at least that tall. In a parent that leaves less room, such as a `Stack.Item grow` below content taller than the screen, the grid keeps that height and its scrolling ancestor scrolls instead of the grid shrinking to a sliver. Ignored for px, length and `'auto'` heights; without it nothing changes.
- ec6503e: Every open overlay root carries `data-salmon-overlay`, now a documented public contract: `element.closest('[data-salmon-overlay]')` tells whether focus or an event is inside a Salmon popup, menu, dialog or tooltip, and `document.querySelector('[data-salmon-overlay]')` whether one is open, without relying on internal classes such as `.salmon-dropdown-popup`. Before, only the overlays built on the shared popover primitive had it; the Select, Combobox, TreeSelect and Mention popups, the date and time picker popups, menus, Tooltip, Dialog, Drawer and AlertDialog (only while open), the Data Grid popups and dialogs, and the popups, dialogs and tooltips of the charts, Kanban, Pivot Table, Rich Text, Markdown Editor and SidebarMenu now carry it too.

### Patch Changes

- 8f9f9e8: Opening a `Dialog`, `Drawer`, `Popover` or another focus-managing overlay under React `StrictMode` in development no longer moves focus out to the trigger and back in. Before, StrictMode's extra effect cleanup closed the overlay and returned focus, so a required field with `data-autofocus` in a `Form` was blurred and showed its required error before any input. The same applies to the date picker sheet (`popupMode="modal"`) and the Data Grid edit dialog. Closing an overlay still returns focus to the element that opened it.
- ee97e9a: A Data Grid with a percentage `height` (such as `height="100%"`) now fits its parent with the toolbar and pager included: the grid and its toolbar, adaptive bar, group drop area and pager sit in one `salmon-data-grid-fill` box that takes the height, and the rows take what is left. Before, the rows alone took the full height and the toolbar and pager overflowed the parent. A numeric or length `height` still sets the viewport alone. The Gantt grid pane keeps its borderless grid inside the new box.
- 3e16c2f: DataGrid toolbar: development builds warn once when an item with a built-in id (such as a custom `{ id: 'exportCsv' }`) is activated while nothing serves its command, since such an item is treated as the built-in and stays disabled. The Toolbar page lists the reserved ids and explains why disabled items use `aria-disabled` and keep their tab stop.
- 99f9d62: DataGrid toolbar: a toolbar without layout (inside a `display: none` container such as an inactive tab, or in a DOM without layout such as jsdom) read its width as 0 and moved every item into the "more" menu, caching item widths of 0, so when the container was shown again at a narrow width the items no longer moved into the menu. A width of 0 now leaves the items in place, and the toolbar measures once it has a size.
- Updated dependencies [0002615]
- Updated dependencies [0fcb067]
- Updated dependencies [8f9f9e8]
- Updated dependencies [ec6503e]
- Updated dependencies [78ee60b]
- Updated dependencies [3ccadb5]
- Updated dependencies [63e1a1b]
  - @salmonui/core@0.7.0
  - @salmonui/export@0.7.0

## 0.6.3

### Patch Changes

- a67c171: Enter that raises `onRowClick` from the keyboard is spent on the row click: its default action is cancelled, so a dialog the handler opens no longer receives the same key (its focused close button clicked, its form submitted). The built-in Enter move still runs while selection is on.
- 74d843e: With paging, a sort, filter or search change scrolls the body back to the first row once the new rows are ready, also when the grid is already on page 1 (it used to scroll only when the page changed). `refresh({ page })` scrolls back as well, even on the current page; `refresh()` without a page keeps the scroll position.
- c2606d8: Columns keep the `hidden`, `width` and `pinned` values they were created with when another field recompiles them (a new `header` text, for example), and a changed prop value still applies as runtime state. The column chooser's Reset and `api.resetState()` no longer take written-back values as the definition: after a header change, Reset hides the columns hidden by their definition again, and `resetState()` restores the created widths and pins.
- 2e27c05: `refresh({ silent: true, force: true })` re-reads without the loading indicator even while a read of the same query is in flight: that read is aborted and issued again, so a refresh after a save no longer gets rows from a read that started before it. `silent` alone keeps reusing that read, for polling.
- 1d1eb4d: With paging, `refresh({ page, silent: true })` scrolls the body back to the first row once the new rows arrive; it used to scroll the old rows to the top as soon as the read started.
- @salmonui/core@0.6.3
  - @salmonui/export@0.6.3

## 0.6.2

### Patch Changes

- a50b534: The adaptive (narrow) Data Grid pager keeps the page-size select's accessible name: its "Rows per page" label is now visually hidden instead of removed with `display: none`, which had left the select unnamed for screen readers.
- de17b16: Every container draws a subtle edge again (`--salmon-border-subtle`), on the page and inside other containers, in light and dark: Card (and a Card inside a Card), Data Grid with its toolbar, group panel, adaptive bar and pager, Accordion (and a nested Accordion), dashboard panels, inline Menu and Menubar, standalone Listbox and Calendar, the inline color picker panel, Gantt, Scheduler, PDF viewer, Conversation and its attachments, Image editor, Query-builder groups, pivot dialog fieldsets, Kanban columns and cards, File upload items and the Signature pad surface. Surfaces still carry the layering (the gray page, raised content, sunken insets); the 0.6.0 `--salmon-nested-edge` property is gone. Under `prefers-contrast: more` containers keep `--salmon-border-default`.
- 10f150c: Escape closes an open Select, Combobox, TreeSelect or TimePicker popup wherever focus is, not only on the trigger: a popup opened through the controlled `open` prop while focus stays on another control (a button that opened it) closed only on an outside click, and inside a Dialog the same Escape closed the whole Dialog. The popup now takes Escape as the top layer (`onOpenChange(false)` once, reason `escape`), and focus returns to the trigger only when it was inside the popup or lost, so the control that opened it keeps focus.
- a50b534: Measured rows (`estimatedRowHeight`, row templates) space multi-line cell content by the normal line height instead of one row height per line, and centre cell content in the row: two lines take 43 px instead of 71 px, and a one-line cell keeps its place. With `textWrap: 'content'`, a short cell next to a wrapped one is now centred in the taller row. Detail row content uses the normal line height too (it took the row height as its line height in fixed-height grids).
  
  With `textWrap: 'content'` or `'both'`, rows of controls stay one row high: group captions, inline editors, command buttons, tree toggles and detail rows no longer take the wrapped-text padding (a 36 px row grew to 42 px for a caption and 46 px while editing, so a row jumped when editing started).
  
  Rows sized by `getRowHeight` centre their cell text in their own height instead of the grid's `rowHeight` (a 64 px row put the text near the top, a 32 px row overflowed by 4 px), and a row span drawn from a later row keeps its text centred in the span's first row.
- a50b534: The pagers can show a "Go to page" field: `paging.pageJump` on the Data Grid and `pageJump` on the standalone `Pager`. Type a page and press Enter, or leave the field, to go there; a number past the ends is clamped to the first or last page, and Escape or text that is not a number restores the current page. The jump raises one `onBeforePageChange` / `onPageChange` pair with `source: 'keyboard'` and keeps focus in the field. Its label is the new `goToPage` locale key ("Go to page") of `dataGrid` and `pager`, translated in every locale of `@salmonui/locales`.
- a50b534: `renderPager` receives `totalKnown`: `false` while a remote total is unknown (as `getPageInfo().totalKnown`), when `pageCount` is the current page and `totalRowCount` is 0.
  
  Frozen rows (`stickyRows`, `stickyBottomRows`) no longer cover or hide behind the sticky added rows of editing (`showNewRow`, added unsaved rows): the frozen top rows stick below the top added rows, the frozen bottom rows above the bottom ones.
- a50b534: Follow-up fixes for remote paging and editing:
  
  - While a remote total is not known yet, the pager info reads "Page 3" instead of "3 of 3 pages", Next stays enabled (the page is requested as given), the page field is not capped, and the page change announces "Page 3".
  - Query props that change in the same render (filters with the page, a sort with filters) read the data source once; `engine.batch()` now reads a remote source once for the query changes made inside it. A controlled app passing back the filters of a filter row change no longer re-reads the source and aborts the first read.
  - Row numbers follow the rows shown: while the next remote page loads, or after its read fails and the rows stay, they keep their page's numbers. New `snapshot.data.paging`: the page of the current rows when the source pages.
  - Rows added at the bottom in editing stay above the footer aggregate rows and the data error bar instead of covering them.
- a50b534: Paging and refresh fixes for server data:
  
  - A remote source's page can be set before its first result (a controlled `paging.page`, `paging.syncUrl`, `goToPage`, next): until the total arrives the page is requested as given, `getPageInfo()` reports `totalKnown: false`, the pager hides the item count, the last page button and the `'all'` size, and going to the last page is rejected with `pageCountUnknown`. When the total ends before the requested page, the grid goes to the last page and raises `onPageChange` (`source: 'api'`). A controlled `paging.page` set back to 1 now applies, and the `syncUrl` page is applied before the first read, so the source is read once.
  - A page change scrolls the body back to the first row once the new rows are ready; the horizontal position stays. Refreshes and `restoreState` scroll positions are kept.
  - `api.refresh({ page })` re-reads from that page in one read (with paging it raises `onPageChange`; with infinite scroll `page: 1` reloads from the start). `api.refresh({ silent: true })` polls without the loading indicator or `aria-busy`, keeps the rows when the read fails (`onError` still fires) and reuses a read of the same query still in flight.
  - Changing the sort now returns to page 1, like filters and search, and a sort, filter or search change on a later page reads the source once instead of twice.
  - A `sorting`, `filtering` or `search` prop change that returns to page 1 raises `onPageChange` (`source: 'api'`), so a page kept in the URL stays in step.
- a50b534: `api.refresh()` no longer re-renders every visible cell. Cell snapshots are kept across a refresh and revalidated by value and formatted text, so a cell whose value did not change does not re-render, while rows mutated in place still show their new values. Rows, and cells with `renderCell`, a function `cellProps` / `cellClassName`, or a grid-level `getCellProps` (they can read any field of the row), still re-render on each refresh.
  
  Fixed: cells with `renderCell`, a function `cellProps` / `cellClassName`, or a grid-level `getCellProps` now re-render when their row object is replaced (a data source patch, `setRowData`, an edit commit). Before, a template that read another field of the row kept showing the old value until its own value changed.
- a50b534: `onRowClick` also fires from the keyboard: Enter on a focused data cell (Space too while selection is off) raises it with `source: 'keyboard'`, and `preventDefault()` cancels the Enter move. A click on a button, link or input inside a row no longer raises `onRowClick` (`onCellClick` still fires), and Enter or Space on a focused button inside a cell now reaches the button instead of moving or toggling the selection. While `onRowClick` is bound, data rows carry `data-clickable` with `cursor: pointer`. `getRowProps` accepts `aria-label`, `aria-labelledby` and `aria-describedby` for the row (new `DataGridRowAttributes` type). The new `loading` prop shows the loading indicator and `aria-busy` declaratively from the first render, the server render included; it sets the same flag as `api.setLoading()`, and the later of the two wins.
- e572a4c: Select and TreeSelect draw the option labels that size their trigger as generated content (`::before` with `content: attr(data-label)`) instead of hidden text nodes, so the labels no longer show up in the control's `textContent`, in queries by text (Testing Library or Playwright `getByText` found the placeholder twice), in find in page or in copied text.
- a50b534: A failed read no longer clears rows that already loaded. When a refresh, a poll, or a page or sort change fails, the last rows and the total stay on screen in muted text, and the error shows in a one-row bar at the bottom of the grid (above any footer rows) with its Retry button; `renderError` receives `stale: true` there so it can render compact content. Screen readers hear that failure politely instead of being interrupted. When the first read fails, the error still stands in for the rows.
- a50b534: DataGrid: toolbar items take `loading` (a busy ring in the icon slot, `aria-busy` and `aria-disabled`, activation ignored, disabled in the overflow menu), and `columnChooser.showResetButton` adds a Reset button that returns the listed columns to the visibility of their definition (`hidden`); new locale key `resetColumns`.
  Locales: `resetColumns` in every locale; zh-Hant uses 欄位 / 選擇欄位 / 搜尋欄位 for the column chooser, and the one-character column chooser labels of zh-Hans, yue, yue-Hans, ja and ko are replaced.
- Updated dependencies [de17b16]
- Updated dependencies [10f150c]
- Updated dependencies [e572a4c]
  - @salmonui/core@0.6.2
  - @salmonui/export@0.6.2

## 0.6.1

### Patch Changes

- 825de2d: The adaptive Data Grid's card list shows the page surface (`--salmon-surface-base`) in the 8px gap between cards again, as a grouped list does, instead of a darker `--salmon-surface-sunken` band.
- Updated dependencies [825de2d]
  - @salmonui/core@0.6.1
  - @salmonui/export@0.6.1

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
  - @salmonui/export@0.6.0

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
  - @salmonui/export@0.5.0

## 0.4.2

### Patch Changes

- @salmonui/core@0.4.2
  - @salmonui/export@0.4.2

## 0.4.1

### Patch Changes

- 93adff7: Validation rules take `schema`: any Standard Schema (Zod 4, Valibot,
  ArkType, `@hy_ong/zod-kit`, ...), with no dependency added. It runs after
  the built-in rules pass and before `validate`, also on empty values, and
  shows the first issue's message; async schemas are awaited. Form fields,
  Data Grid columns and `InlineEdit` run it; QueryBuilder uses a schema's
  synchronous result. `required` still drives the required mark. `Form`
  takes `schema` too, checking `{ [name]: value }` of its fields and showing
  each issue on the field its path names, for cross-field rules such as a
  password confirmation. `TextField` and `TextArea` take `trim`, which
  removes leading and trailing whitespace on blur and before a form submit
  validates (`onValueChange` reason `'trim'`).
- Updated dependencies [93adff7]
  - @salmonui/core@0.4.1
  - @salmonui/export@0.4.1

## 0.4.0

### Patch Changes

- Updated dependencies [247647b]
  - @salmonui/core@0.4.0
  - @salmonui/export@0.4.0

## 0.3.0

### Minor Changes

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
- Updated dependencies [d257e0d]
- Updated dependencies [12a8971]
  - @salmonui/core@0.3.0
  - @salmonui/export@0.3.0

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
  - @salmonui/export@0.2.0
