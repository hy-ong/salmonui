# @salmonui/locales

## 0.8.0

### Minor Changes

- 4024166: New button families, and tags outside a group.
  
  - `Icon` (`@salmonui/buttons/icon`) sizes, spins, rotates and names a custom SVG or SVG component. It ships no icon set.
  - `FloatingButtonGroup` and `BackToTop` (`@salmonui/buttons/floating-button`): a stack of floating buttons, always shown or opened by click or hover, and a button that appears after scrolling, with an optional progress ring (`showProgress`).
  - **Breaking:** a `Tag` outside a `TagGroup` is an inline `span` label, not a `div` with the `row` role. It takes `color`, `variant`, `size`, `href` and an `onClose` button. `TagGroup` takes `variant` and `removeIcon` for its tags.
- 4024166: Calendar and picker additions.
  
  - `Calendar` and `RangeCalendar`: week and quarter selection, `layout="full"` with room for content in the cells, `renderCell`, `renderHeader`, `showYearButtons` and icons for the previous and next buttons.
  - `DateField`: weeks (`2026-W12`) and quarters (`2026-Q1`).
  - `DatePicker`: week and quarter granularities, `presets`, `isTimeDisabled` and `selectionMode="multiple"` with typed entry, removable tags, `renderTag` and `maxVisibleValues`.
  - `DateRangePicker`: time, week and quarter ranges, disabling a single end, and ids and placeholders per end.
  - The pickers take `variant`, `warning`, adornments, `placement`, `container` (the element the popup renders into) and `renderAction`, which replaces the Today, Now, Cancel and Apply buttons.
- 4024166: New `TimeRangePicker` (`@salmonui/calendars/time-range-picker`): two time fields with one popup, `presets`, `showNowButton`, `allowEmpty`, `placeholderValue` and `order` (`false` allows a range over midnight). A pasted `09:00 - 17:30` fills both ends.
- 4024166: QRCode: `status` covers the symbol with a loading, expired or scanned layer and an optional refresh button, `logoSrc` and `logoSize` draw an image logo that the export inlines, `bordered` frames the symbol, `boostErrorCorrection` controls the error correction level and `renderer="canvas"` draws on a canvas, the `logoSrc` image included when it is of the same origin or sent with CORS headers.
- 4024166: Row selection.
  
  - **Breaking:** selected rows stay selected across sort, filter, search, grouping and page changes. Pass `selection={{ persistent: false }}` to clear them as before. After select all over a remote source, a changed filter or search still clears the selection.
  - Select all under a filter keeps the rows it covered when the filter changes, and select all, its removal and invert leave selected rows hidden by a filter alone.
  - `selection.control: 'radio'`, `selection.isRowSelectable` and `selection.menu`, a header menu with select all, invert, clear and custom items.
- 4024166: New dropdown components.
  
  - `AutoComplete`: a text field with suggestions whose value is the text, with `backfill`, `autoHighlight`, a custom input through `renderInput` and remote suggestions.
  - `Cascader` and `CascaderPanel`: a path through nested data, one column per level, single or multiple with tri-state checks, `changeOnSelect`, hover expansion, search over paths and lazy levels.
  - `Transfer`: two lists with search, select all, paging, a one-way mode, footers and custom list content. The lists stack in a narrow container.
- 4024166: ColorPicker commits, formats and gradients.
  
  - **Breaking:** every pick commits at once. Pass `commitBehavior="confirm"` to keep the Apply and Cancel buttons.
  - `gradient` edits CSS `linear-gradient()` values, beside solid colors or alone.
  - The `hsb` format, a format select in the panel (`showFormatSwitch={false}` hides it), `showText`, `renderTrigger`, `openOn="hover"`, `renderPanel`, `placement` and `arrow`.
  - `ColorArea`, `ColorSlider` and `ColorSwatchPicker` with a `name` take their value, size and disabled state from the `Form`.
- 4024166: FileUpload lists, previews and preparation.
  
  - **Breaking:** with `multiple` and `maxFiles={1}` a new file replaces the current one instead of being marked `tooMany`.
  - `listType`, `createThumbnail`, `onPreview`, `downloadable`, `onDownload`, `pasteable`, `openOnClick`, `showTrigger`, and `url` and `thumbnailUrl` on entries.
  - `prepareFile` changes or rejects a file before it is queued; the file is listed as `preparing` meanwhile.
- 4024166: Slider marks, thumbs and value label.
  
  - **Breaking:** `Slider` fills its track by default. Pass `fill={false}` for no fill, which now also removes the fill of a range.
  - **Breaking:** the value label shows on hover, while dragging and on keyboard focus. Pass `valueLabel={{ show: 'never' }}` to turn it off.
  - An array value of any length renders a thumb per entry, and `editable` lets the user add and remove them; `thumb` in the change details is therefore any `number`. Also `marks`, `step={null}` to stop only at the marks, `dots`, `reverse` and `draggableRange`.
- 4024166: Text field additions.
  
  - **Breaking:** `OtpField` has 6 cells by default (was 4). Pass `length={4}` for the previous count.
  - `SearchField` is a `TextField` with an attached search button.
  - `TextField` and `TextArea`: `variant`, `warning`, `onEnterPress` and a count rule. `TextField` also takes addons, `showCount` and a controlled password reveal. `MaskedField`, `ColorField` and `OtpField` take `variant` and `warning`, `MaskedField` addons, and `OtpField` a separator and a `transform` function.
  - `NumberField`: `stringMode` for exact decimal strings, custom formatters, `onStep` and side buttons. Enter now rounds and clamps the typed value, as blur does.
- 4024166: Card shorthand props and a default EmptyState.
  
  - **Breaking:** `title` of `Card` is now its heading, not the HTML `title` attribute.
  - `Card`: `title`, `extra`, `cover` and `actions` build the parts of a plain card. Also loading, hoverable, borderless and inner looks, `Card.Grid` cells and an inset for `Tabs` placed directly in it.
  - **Breaking:** an `EmptyState` without an `icon` draws a small illustration, and without a title or description it says "No data" in the locale. `image={false}` leaves the picture out; `image` also takes a URL or a node, and `size` sets three sizes.
- 4024166: New display components.
  
  - `Image` and `ImagePreviewGroup`: placeholder, load progress, fallback and a full-screen preview with zoom, drag, pinch, rotation, flips and keyboard control.
  - `Result`: status graphic, title, description, actions and detail for an outcome or a 404, 403 or 500 page.
  - `Watermark`: a repeated text or image layer that is restored when removed and carries into dialogs and drawers opened inside it.
- 4024166: Splitter collapse buttons and resize options.
  
  - **Breaking:** a `collapsible` pane shows collapse and expand buttons on the separator on hover, on focus and on devices without hover. `collapsible={{ start: true, end: true, showButton: false }}` hides them.
  - `lazy` previews the separator and resizes on release; `onSeparatorDoubleClick`, `resetOnDoubleClick`, `handleIcon`, `unmountCollapsed` and `animated` are new.
  - With two collapsible panes around a separator, Enter expands the collapsed one, and the second pane's collapse button is in the Tab order.
- 4024166: New `Typography` family (`@salmonui/layout/typography`): `Text`, `Title`, `Paragraph` and `Link` with tones and decorations, a copy button, truncation by lines with expand, suffix and tooltip, and a `shimmer` for text in progress. Without `copyable` or `truncate` they render without client code.
- 4024166: `Tabs` takes `items`, card tabs, sizes, alignment, a gap, an indicator length, content on both sides of the list, a new-tab button, one close handler for every tab, custom icons, a custom More tabs menu, a scroll callback and `panelMount` per panel. The selection line slides to the new tab by default (`animated={false}` turns it off); panels can fade in. The rules of a tab list no longer reach a `Tabs` nested in a panel.
- 4024166: New `Tour` (`@salmonui/overlays/tour`): a guided walk over the elements of a page, with a panel at each step's target or in the center, a mask with a hole, controlled `open` and step, custom buttons and indicators, and keyboard navigation. The page does not scroll while a tour is open; pass `lockScroll={false}` to let it.

### Patch Changes

- eb5522c: The Excel filter dialog (`filtering.ui: 'excel'`) is laid out as a spreadsheet's filter: a menu at the top with the column's two sort items ("Sort A to Z" / "Sort Z to A", "Sort smallest to largest" / "Sort largest to smallest", "Sort oldest to newest" / "Sort newest to oldest"; shown when the grid sorts and the column is sortable, the current direction checked, `sorting.order` respected, a controlled `sorting` raises the usual sort events), Clear filter (disabled while the column has no filter), and a Text, Number, Date or Date and time filters submenu (none for booleans) with the column's operators and Custom filter…. A submenu item opens a custom filter dialog in place of the Excel dialog: "Show rows where:", the column name, two operator and value rows joined by And or Or, and Match case for text columns (the conditions carry `matchCase`). ↑ ↓ move in the menu, → or Enter open the submenu, ← or Escape return. The Excel dialog's buttons are OK and Cancel (Clear moved into the menu as Clear filter); the checklist keeps OK and Clear. `onBeforeFilterMenuOpen` / `onFilterMenuOpen` report the custom filter dialog with `dialog: 'custom'` (before, it was the custom-condition section inside the dialog); preventing it keeps the Excel dialog open.
  
  The filter dialogs' value fields show an "Enter value" placeholder; date and date-time conditions use the grid's own date editor (a text field with a calendar button, loaded with the first date filter dialog) instead of the native date input; a column shown through `valueFormatter` or a lookup offers a select of its shown values for Equal and Not equal; and `renderFilter` now also replaces the value editor of both conditions in the custom filter dialog.
  
  The value editors of the filter dialogs, built-in or from `renderFilter` (a `Select`, `Combobox`, `DatePicker`, ...), fill the condition's width without a `style` and take the built-in fields' height, font size and padding, as in a filter row cell. Picking in such a control's popup (a `Select` list) no longer closes the filter dialog: a press inside any Salmon overlay that does not hold the grid counts as inside. The grid's popovers place themselves again when their content grows or shrinks (a list that loads, the custom filter dialog), so they stay inside the window; a dialog taller than the window scrolls with its button row kept in view at the bottom.
  
  Auto-fit (double-clicking a resize handle, `autoSizeColumns`) measures a sortable heading with its sort arrow, so sorting the column later does not truncate the title.
  
  A remote source without `capabilities.facets` no longer shows "Filter is not available" in the checklist and Excel dialogs: the dialog says "The list of values is not available" in place of the search box, Select All and the list, and the sort items, Clear filter and the custom filter dialog work as usual.
  
  A filtered column's header button shows a solid funnel with a dot (was the outline funnel in the primary text color), so the state reads without color, also in forced colors; the idle funnel is drawn as an outline. The last button of a heading ends its glyph on the column's text line.
  
  The filter row's built-in cells have a clear button at the input's end, shown while the cell has text, is filtered or holds focus; it removes the column's filter, is reachable with Tab and is named "Clear {column} filter". A `renderFilterCell` cell gets none. The filter row inputs now start and end on the column's text line (the cells' inline padding, 12px, or 10px under compact density) instead of 4px from the cell edges.
  
  New `localeText` keys, translated in every locale of `@salmonui/locales`: `sortAtoZ`, `sortZtoA`, `sortSmallestToLargest`, `sortLargestToSmallest`, `sortOldestToNewest`, `sortNewestToOldest`, `filterValuePlaceholder`, `filterValuesUnavailable`, `clearFilter`, `textFilter`, `numberFilter`, `dateFilter`, `dateTimeFilter`, `customFilter`, `customFilterCaption` and `filterBarClear`. The `clearFilter` icon name of the `icons` prop replaces the Clear filter item's icon.

## 0.7.0

No changes in this release.

## 0.6.3

No changes in this release.

## 0.6.2

### Patch Changes

- de17b16: Every container draws a subtle edge again (`--salmon-border-subtle`), on the page and inside other containers, in light and dark: Card (and a Card inside a Card), Data Grid with its toolbar, group panel, adaptive bar and pager, Accordion (and a nested Accordion), dashboard panels, inline Menu and Menubar, standalone Listbox and Calendar, the inline color picker panel, Gantt, Scheduler, PDF viewer, Conversation and its attachments, Image editor, Query-builder groups, pivot dialog fieldsets, Kanban columns and cards, File upload items and the Signature pad surface. Surfaces still carry the layering (the gray page, raised content, sunken insets); the 0.6.0 `--salmon-nested-edge` property is gone. Under `prefers-contrast: more` containers keep `--salmon-border-default`.
- 10f150c: Escape closes an open Select, Combobox, TreeSelect or TimePicker popup wherever focus is, not only on the trigger: a popup opened through the controlled `open` prop while focus stays on another control (a button that opened it) closed only on an outside click, and inside a Dialog the same Escape closed the whole Dialog. The popup now takes Escape as the top layer (`onOpenChange(false)` once, reason `escape`), and focus returns to the trigger only when it was inside the popup or lost, so the control that opened it keeps focus.
- a50b534: The pagers can show a "Go to page" field: `paging.pageJump` on the Data Grid and `pageJump` on the standalone `Pager`. Type a page and press Enter, or leave the field, to go there; a number past the ends is clamped to the first or last page, and Escape or text that is not a number restores the current page. The jump raises one `onBeforePageChange` / `onPageChange` pair with `source: 'keyboard'` and keeps focus in the field. Its label is the new `goToPage` locale key ("Go to page") of `dataGrid` and `pager`, translated in every locale of `@salmonui/locales`.
- e572a4c: Select and TreeSelect draw the option labels that size their trigger as generated content (`::before` with `content: attr(data-label)`) instead of hidden text nodes, so the labels no longer show up in the control's `textContent`, in queries by text (Testing Library or Playwright `getByText` found the placeholder twice), in find in page or in copied text.
- a50b534: DataGrid: toolbar items take `loading` (a busy ring in the icon slot, `aria-busy` and `aria-disabled`, activation ignored, disabled in the overflow menu), and `columnChooser.showResetButton` adds a Reset button that returns the listed columns to the visibility of their definition (`hidden`); new locale key `resetColumns`.
  Locales: `resetColumns` in every locale; zh-Hant uses 欄位 / 選擇欄位 / 搜尋欄位 for the column chooser, and the one-character column chooser labels of zh-Hans, yue, yue-Hans, ja and ko are replaced.

## 0.6.1

### Patch Changes

- 825de2d: The adaptive Data Grid's card list shows the page surface (`--salmon-surface-base`) in the 8px gap between cards again, as a grouped list does, instead of a darker `--salmon-surface-sunken` band.

## 0.6.0

### Minor Changes

- f4ca18c: Surfaces follow Apple's grouped model instead of outlines: layers come from background color, not borders.
  
  - Light `--salmon-surface-base` is now a light gray (`#f3f4f8`, was white): the page and window layer. Content and controls sit on `--salmon-surface-raised` (white); popups on `--salmon-surface-overlay`. `--salmon-surface-sunken` and `--salmon-surface-disabled` move a step darker (`#e3e5e9`). Dark keeps its base / raised / overlay steps. `--salmon-border-strong` and `--salmon-text-placeholder` sit at exactly 4.5:1 (light `#6f7074`), `--salmon-border-default` at 3:1 (`#8c8d91`).
  - Fields, triggers, checkboxes, grid cells, editors, chart plot areas and other content use `surface-raised` instead of `surface-base`; only page-level backgrounds (SidebarLayout, Kanban's board) keep `surface-base`.
  - Containers draw no outline: Card, Data Grid (and its toolbar, group panel, adaptive bar, pager), Accordion, dashboard panels, inline Menu and Menubar, standalone Listbox and Calendar, Gantt, Scheduler, PDF viewer, Conversation, Image editor, Query-builder groups and pivot dialogs keep a transparent border (drawn in forced colors) and a raised surface; nested containers use `surface-sunken`. Inside another raised container (Card, Dialog, Drawer, Popover, dashboard panel, a Data Grid detail, an Accordion panel) they draw `--salmon-border-subtle`, so white on white keeps an edge. Under `prefers-contrast: more` they draw `--salmon-border-default`.
  - Neutral buttons (Button's neutral solid and the buttons inside components) are a gray fill without an outline (`--salmon-text-primary` at 10 %, 14 % on hover, 18 % pressed); outline buttons keep their 3:1 border.
  - Segmented controls (attached ToggleButtonGroup, Scheduler's view switcher, Gantt's narrow pane switch, QueryBuilder's And / Or) are a gray track with a lightly shadowed `surface-overlay` selected segment (white in light, a clear step up in dark); under `prefers-contrast: more` only the selected segment is outlined; forced colors mark it with Highlight.
  - Fields keep their 3:1 border and focus; popups keep their subtle edge and shadow; the table header line stays a 3:1 boundary.

## 0.5.0

No changes in this release.

## 0.4.2

### Patch Changes

- 25bdcb8: DateRangePicker: with `allowEmpty`, a single click in the popup chooses an open-ended range (Apply commits it; with `confirm={false}` closing the popup does), so "from" or "until" ranges no longer need typing.
  
  The calendar announces that single day as the end date when it ends the range (new `calendar.rangeEndSelected` locale key, translated in every locale), and picker popups dismissed by Escape or Tab report `source: 'keyboard'` instead of `'pointer'`.

## 0.4.1

No changes in this release.

## 0.4.0

### Minor Changes

- 82c4820: `TextField` with `type="password"` shows an eye button that shows and
  hides the characters, as a toggle with `aria-pressed`; `reveal={false}`
  removes it. The FormRenderer `password` widget gets it too. The button is
  named by the new `textField.showPassword` locale key ("Show password"),
  translated in every locale of `@salmonui/locales`.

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
