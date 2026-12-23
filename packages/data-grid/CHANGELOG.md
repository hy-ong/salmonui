# @salmonui/data-grid

## 0.8.0

### Minor Changes

- 4024166: A Data Grid (with its toolbar, group panel, adaptive bar and pager) or a `Table` placed directly in a `Card`, or in the body of a `padding="none"` Card, drops its outer border and corners, so the Card is the frame. It keeps one line where it touches a header, actions or another part.
- 4024166: `ConfigProvider` (`@salmonui/core/config`) sets component defaults that are not theme or text for a subtree: `size`, `disabled`, field `variant` (`'outlined'`, `'filled'`, `'borderless'`, `'underlined'`), `renderEmpty`, `popupContainer`, `direction` and `spinnerIndicator`. Providers nest and merge entry by entry; a component's own prop wins, then its group or `Form`, then the nearest provider. `useConfig()` returns the merged values. The Config provider docs page lists which components read each setting.
- 4024166: Column options.
  
  - `headerColSpan` lets a heading cover the next columns. Its resize edge, resize keys and auto-size act on all of them, in proportion to their widths.
  - `visibleFrom` hides a column below a viewport breakpoint, without changing the user's own column choices or the saved state.
  - `defaultColumn` fills in the fields a column leaves out.
  - `sortOrder`, `defaultSort`, `sortPriority` and `sortTooltip`; `sorting.tooltip` names the next sort step on every sortable header.
  - `rowHeader` marks row header cells. Row, cell and header props take any HTML attribute and event the grid does not manage itself, `headerProps` may be a function, and `getHeaderRowProps` covers the header rows.
- 4024166: Filter menus. `filter.items`, `mode`, `multiple` and `search` turn the checklist into a list, tree or radio list of declared choices. `renderFilterMenu` draws the whole menu, `renderFilterIcon` its header icon, and `filterPredicate` tests the whole row.
- 4024166: Grid layout.
  
  - `stickyHeader` keeps the header and a horizontal scrollbar in view while the page or a container scrolls a tall grid. `showHeader={false}` hides the header rows.
  - `summary` renders free-form summary rows below the header or at the bottom, with cells that span columns.
  - `renderTitle` and `renderFooter` render around the grid with the rows of the page. `paging.position` and `paging.align` place the pager.
  - `expandedDetails` with `onExpandedDetailsChange`, `expandDetailOnRowClick` and `detailColumn` control the detail rows and their toggle column.
- 4024166: Row selection.
  
  - **Breaking:** selected rows stay selected across sort, filter, search, grouping and page changes. Pass `selection={{ persistent: false }}` to clear them as before. After select all over a remote source, a changed filter or search still clears the selection.
  - Select all under a filter keeps the rows it covered when the filter changes, and select all, its removal and invert leave selected rows hidden by a filter alone.
  - `selection.control: 'radio'`, `selection.isRowSelectable` and `selection.menu`, a header menu with select all, invert, clear and custom items.
- 4024166: Pager defaults and layout options.
  
  - **Breaking:** `Pager` and Data Grid paging start at 10 items per page (was 12), and `pageSizeOptions: true` offers 10, 20, 50 and 100 (was All, 5, 10, 12 and 20). Pass `defaultPageSize={12}` to `Pager`, `pageSize: 12` to the grid's `paging`, or an options array for the previous values.
  - **Breaking:** `Pager` without `pageSizeOptions` shows a page size select once `totalCount` is greater than `pageSizeThreshold` (default 50), except in `simple` mode or with a `pageSize` without `onPageSizeChange`. Pass `pageSizeOptions={false}` to hide it.
  - `Pager`: `size="lg"`, `align`, `disabled`, `hideOnSinglePage`, `simple`, `renderItem`, `pageJump.goButton`, `buttonTitles` and the item range of the page in the render context.
- 4024166: Corner radii follow the nesting level of each component.
  
  - A framed container inside a Card, Dialog, Drawer or Popover (Data Grid, Table, Accordion, Calendar, Listbox, Message, the editors, Gantt, Scheduler, Kanban columns and others) takes the `md` radius instead of repeating the `lg` of its parent, through the new `--salmon-container-radius` variable. Popups and dialogs keep `lg`.
  - Rows of the Select, Combobox and TreeSelect popups, Listbox, TreeView, the Data Grid filter value list and the Pivot Table member list sit 4px from the frame with the `sm` radius, like Menu items; they were square and ran to the frame.
  - Segments of ToggleButtonGroup, the Scheduler view switcher, the QueryBuilder And / Or switch and the Gantt pane switcher, and other inner corners, are concentric with the corner around them.

### Patch Changes

- f54f3d6: The default theme separates headers, striped rows, hover and selection, which ran together before. The neutral ramp follows the common neutral scale (gray 50, 100, 200, …), and a new `--salmon-surface-striped` token colors alternate rows (Data Grid striped rows and the striped Combobox grid; it was `--salmon-surface-sunken` in the Combobox). In the light scheme the page (`--salmon-surface-base`) is gray 100 under white panels, the neutral header surface (`--salmon-surface-header`) and the hover take gray 100 (one step off the white rows), striped rows gray 50, and `--salmon-surface-selected` / `-selected-hover` move one primary step deeper (100 and 200), so a selected row stands apart from hovered and striped ones. In the dark scheme the page is gray 950, striped rows step down to 950 under the 900 rows, and the selection uses primary 900 with selected-hover 950. The Data Grid pager now sits on `--salmon-surface-raised`, part of the grid's panel instead of a header band, and the SidebarMenu selected item uses `--salmon-surface-selected` (was `--salmon-color-primary-subtle`). The neutral soft Badge has a raised fill inside its edge, so it stays visible on a selected row.
  
  The primary and warning text colors are now chosen to keep 4.5:1 on their subtle-hover fill too (for the primary, the selection fill), so links (`--salmon-text-link`) and `--salmon-color-primary-text` are one step darker for the default primary; `--salmon-border-selected`, `--salmon-state-focus-ring` and `--salmon-state-drag-indicator` keep 3:1 on the selected fills and move to the primary color itself. No token is renamed or removed.
- d93be0c: Table column headings now take the primary color by default, with the text, sort, filter and menu icons, the select-all checkbox, the resize handle and the focus ring colored automatically from it: near-white on a dark primary, near-black on a light one, at 4.5:1 or more for text and icons and 3:1 for the focus ring. This applies to the column headings of the Data Grid, Tree Grid and Pivot Table, the `Table` header row, the multi-column Combobox and the Gantt timeline (one header band with its grid pane). The Data Grid filter bar, summary and footer rows, the pivot grand total and the editor toolbars keep the neutral `--salmon-surface-header`. The table header surface (`surfaces.tableHeader`) now defaults to `'primary'`; set it to another hex color for a different header color. In the dark scheme a `'primary'` surface (the default table header, and a sidebar or app bar set to `'primary'`) takes the dark scheme's own primary (`--salmon-color-primary`, `#5c94a5` for a `#0e4d5c` seed) instead of the seed, so it stands apart from the dark rows, with its text and icons colored from that; a hex surface keeps one color in both schemes. Under `prefers-contrast: more` a surface whose text has under 7:1 moves its color away from the text until it has (the default blue header darkens to `#0f4cd3`). A nested `ThemeProvider` paints its tables with its own primary color. Adjacent column headings of the Data Grid (also Tree Grid and Pivot Table), the `Table` header row and the multi-column Combobox are separated by a short, vertically centered line in the header surface's border color, none after the last column; it takes no width, gives way to the resize line on hover and to the full-height lines of `gridLines` `'both'` and `'vertical'`. A sorted column heading (each one of a multi-column sort) takes the header surface's hover step, with its sort arrow in the header text color at 4.5:1 or more; the data cells keep the row colors.
  
  In forced-colors mode the Data Grid's built-in icons (sort, filter, column menu, group and detail toggles, pager arrows and the rest) paint with the system text colors. They used the theme color the system color replaced, so they disappeared on a light-text header or in the dark scheme.
- 67cb801: Auto-size (double-clicking a header edge, `Ctrl+Alt+Enter`, the column menu items and `api.autoSizeColumns()`) now sets a column to exactly what it shows: the wider of its header, with the sort, filter, group and menu icons it displays, and its rendered cells, each with its own padding and border. It no longer adds a fixed 28 px to every column, measures what `renderCell` renders instead of the raw value (an enum or ISO date string), narrows template columns that are wider than their content, and gives the same width when repeated. A column outside the rendered column window (column virtualization), including one fitted by Autofit All or a `width: 'auto'` column, is rendered for the measurement, so it gets the same width as when auto-sized after scrolling it into view. With `resizeMode="auto"` the auto-sized column, and a column resized from the keyboard, keep their new width while the other columns re-fit, instead of being stretched again (a keyboard narrowing could make the column wider).
- 2401af0: A column's new `filter.options` (`{ value, label }[]`) declares every value of a code column with its text. The value select of Equal / Not equal in the menu dialog and the Excel custom filter lists these, so it no longer depends on the rows the other filters leave (it was empty when they left none) or on the data source answering facets (it fell back to a text box over a remote source without facets, or while the checklist was searched or cut by its page size). Without `filter.options` the select lists a local lookup's rows, then a `select` editor's `editorProps.options` (a column with that editor now gets the select too), and only then the column's facet as before. The checklist still lists the facet.
  
  The custom filter dialog shows Match case only while one of its conditions types its value: two conditions that pick a code from the value select hide it, and the applied condition then carries no `matchCase`. A `renderFilter` editor keeps the box.
  
  A filter dialog with too little room below its header keeps that place and limits its height to the room: the value list gets shorter (down to three values) and scrolls inside, and OK / Cancel stay in view. It used to move up over its own header when it fit on neither side. With less than 240 px below it opens above the header when it fits there or more room is there, its bottom edge on the header's top. The column menu, column chooser and filter builder still move above when they fit there, and otherwise take the larger side with a limited height instead of covering their anchor. A `maxHeight` in `styles.filterMenu` replaces the limit. Keyboard paging in the value list keeps the active value in view in a shortened list.
- eb5522c: The Excel filter dialog (`filtering.ui: 'excel'`) is laid out as a spreadsheet's filter: a menu at the top with the column's two sort items ("Sort A to Z" / "Sort Z to A", "Sort smallest to largest" / "Sort largest to smallest", "Sort oldest to newest" / "Sort newest to oldest"; shown when the grid sorts and the column is sortable, the current direction checked, `sorting.order` respected, a controlled `sorting` raises the usual sort events), Clear filter (disabled while the column has no filter), and a Text, Number, Date or Date and time filters submenu (none for booleans) with the column's operators and Custom filter…. A submenu item opens a custom filter dialog in place of the Excel dialog: "Show rows where:", the column name, two operator and value rows joined by And or Or, and Match case for text columns (the conditions carry `matchCase`). ↑ ↓ move in the menu, → or Enter open the submenu, ← or Escape return. The Excel dialog's buttons are OK and Cancel (Clear moved into the menu as Clear filter); the checklist keeps OK and Clear. `onBeforeFilterMenuOpen` / `onFilterMenuOpen` report the custom filter dialog with `dialog: 'custom'` (before, it was the custom-condition section inside the dialog); preventing it keeps the Excel dialog open.
  
  The filter dialogs' value fields show an "Enter value" placeholder; date and date-time conditions use the grid's own date editor (a text field with a calendar button, loaded with the first date filter dialog) instead of the native date input; a column shown through `valueFormatter` or a lookup offers a select of its shown values for Equal and Not equal; and `renderFilter` now also replaces the value editor of both conditions in the custom filter dialog.
  
  The value editors of the filter dialogs, built-in or from `renderFilter` (a `Select`, `Combobox`, `DatePicker`, ...), fill the condition's width without a `style` and take the built-in fields' height, font size and padding, as in a filter row cell. Picking in such a control's popup (a `Select` list) no longer closes the filter dialog: a press inside any Salmon overlay that does not hold the grid counts as inside. The grid's popovers place themselves again when their content grows or shrinks (a list that loads, the custom filter dialog), so they stay inside the window; a dialog taller than the window scrolls with its button row kept in view at the bottom.
  
  Auto-fit (double-clicking a resize handle, `autoSizeColumns`) measures a sortable heading with its sort arrow, so sorting the column later does not truncate the title.
  
  A remote source without `capabilities.facets` no longer shows "Filter is not available" in the checklist and Excel dialogs: the dialog says "The list of values is not available" in place of the search box, Select All and the list, and the sort items, Clear filter and the custom filter dialog work as usual.
  
  A filtered column's header button shows a solid funnel with a dot (was the outline funnel in the primary text color), so the state reads without color, also in forced colors; the idle funnel is drawn as an outline. The last button of a heading ends its glyph on the column's text line.
  
  The filter row's built-in cells have a clear button at the input's end, shown while the cell has text, is filtered or holds focus; it removes the column's filter, is reachable with Tab and is named "Clear {column} filter". A `renderFilterCell` cell gets none. The filter row inputs now start and end on the column's text line (the cells' inline padding, 12px, or 10px under compact density) instead of 4px from the cell edges.
  
  New `localeText` keys, translated in every locale of `@salmonui/locales`: `sortAtoZ`, `sortZtoA`, `sortSmallestToLargest`, `sortLargestToSmallest`, `sortOldestToNewest`, `sortNewestToOldest`, `filterValuePlaceholder`, `filterValuesUnavailable`, `clearFilter`, `textFilter`, `numberFilter`, `dateFilter`, `dateTimeFilter`, `customFilter`, `customFilterCaption` and `filterBarClear`. The `clearFilter` icon name of the `icons` prop replaces the Clear filter item's icon.
- 4f1a290: The filter row keeps to the operators a column offers. A prefix (`=`, `!=`, `<>`, `>`, `>=`, `<`, `<=`), a `*` or `%` wildcard and an `a..b` range now pick their operator only when the column's `filter.operators` (or `filtering.operators` for its type) has it; otherwise the whole text is the value of the column's default operator, so in a column that offers only `contains`, `=abc`, `>x` and `a*b` find that text instead of making an `equal`, `greaterThan` or `like` condition the column does not offer. When `onBeforeFilterChange` cancels a change from the filter row, the cell shows the filter that still applies again (and the operator dropdown its operator), instead of keeping the text that was not applied.
  
  A control placed in a filter row cell with `renderFilterCell` (a `Select`, `Combobox`, `TextField`, `NumberField`, `DatePicker` and the like) fills the cell's width and shrinks with a narrow column without a `style`, and takes the built-in input's height (the row less its 4px inset; a `Select` was 1px taller and sat half a pixel off), font size and inline padding under either density (under compact density a `Select` had a 14px font and the built-in input a 12px padding). The filter cell sets `--salmon-control-height-md` and `--salmon-control-font-size-md` and, through the built-in input, uses `--salmon-control-padding-md`; the grid root exposes its cell font size as `--salmon-data-grid-font-size`.
  
  The pager's filter status shows each value as the column shows it in a cell: through the column's `valueFormatter`, else its `format` (numbers and dates in the grid's locale and time zone, a `YYYY-MM-DD` day as that day), and a boolean as the catalog `true` / `false` text. A column that stores codes (`staff`, `active`) and shows them with `renderCell` sets `valueFormatter` to the code's text, and the status reads "Status: Equal Active" instead of "active"; the formatter gets no row there. Text typed for a text operator (`contains`, `startsWith`, `like`, ...) is shown as typed. A formatted column now shows its format in the status, for example "Amount: Greater than or equal $200.00" for a `C2` column (was "200").
- 4024166: Data Grid fixes.
  
  - Filtering and search: a search applied before its remote answer arrives no longer filters by the previous values, a failed facet read raises `onError`, a condition applied elsewhere replaces typed text that was not applied, and an unchanged filter is evaluated again when the columns or the time zone change.
  - Editing: deleting a row with a draft keeps the dirty count right, a rejected write keeps the drafts of other rows, edits made during a write are kept, rows added to child arrays get their relation field, and settings removed from `editing` stop applying. A popup that a click in a cell opens outside the cell keeps the focus instead of losing it to the cell.
  - Child grids: events, focus and lookups of a nested grid no longer reach the parent grid.
  - Grouping and tree: blank group keys form one group, group captions follow the locale and currency, group chips can be dragged in both directions, a failed or aborted load settles and can be retried, and expanded rows whose load was dropped load again.
  - Merged cells no longer hide differing values inside a block.
  - Pinned and sticky rows take part in click selection, double-click editing, fill and row drag.
  - Selection: extending a selection keeps the other cell ranges, and Ctrl shortcuts work on non-Latin keyboard layouts.
  - Paging and infinite scroll: a page size change keeps the shown page, `onBeforePageChange` fires only for real changes, and blocks past the end are no longer requested over and over.
  - Aggregates and exports use the grid's currency and time zone. Copied rows keep multi-line cells and column clipboard formats. Number parsing accepts U+2212, letter currency symbols and a leading percent sign.
  - Restored state keeps wildcard searches, columns that share a field, and pages of an expanded tree. A failed state save is tried again.
  - Lookup columns can be added after the grid was created, and their cells follow a changed `renderCell` or `cellProps`.
  - Stacked headers: the lower part of a pinned heading takes clicks, drags and resizing.
  - A column removed from `columns` leaves the grid, and `styles.headerCell` applies to header group cells.
- 276ec56: Even spacing on a list page. A `Container` pads all four sides by one gutter, the new public `--salmon-container-gutter` variable (16px; `--salmon-container-padding-block` and `--salmon-container-padding-inline` still override one axis): the inline padding was 16px to 32px and the block padding 24px. A `Stack` directly inside a Container defaults its gap to that gutter instead of 1rem, so the sections of a page sit as far apart as they sit from the sidebar and the app bar; a `gap` prop or `--salmon-stack-gap` still wins and nested Stacks keep their own default (1rem on the page, 12px inside a container such as a Card body). A `Card` without `padding` pads its parts 12px on both axes (the same as `sm`) instead of 8px block and 12px inline. The Data Grid toolbar and group panel pad 8px above and below their 32px controls instead of 4px, so a toolbar is 49px tall instead of 44px and its controls sit on whole pixels (they were 1.5px off center); the inline padding, in line with the header text, is unchanged.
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
- 93cb4b0: `TabPanel fill` with a Data Grid at `height="100%"` in a Dialog without a `height` no longer collapses the grid to its border (2 px) with the Dialog stuck at a small height. The Dialog now keeps its content height with few rows, the grid as tall as its rows; with more rows it grows to its maximum height (the screen less 32 px), then the rows scroll inside the grid and its pager stays at the bottom above the footer, while the body does not scroll. The same content still fills a Drawer or a Dialog with a `height`, so one `Tabs` serves both. A Data Grid at a percentage height placed directly in a Dialog or Drawer body behaves the same way.
  
  A Dialog or Drawer body lays out a child marked `data-salmon-fill` (the percentage-height Data Grid, and `Tabs` while a `fill` panel is selected) as a flexible child, and a percentage-height Data Grid inside counts its rows' height there. Elsewhere a percentage height works as before and needs a parent with a definite height.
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
- Updated dependencies [4024166]
- Updated dependencies [c4e545b]
- Updated dependencies [93cb4b0]
  - @salmonui/core@0.8.0
  - @salmonui/export@0.8.0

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
