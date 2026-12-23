# @salmonui/layout

## 0.8.0

### Minor Changes

- 4024166: A Data Grid (with its toolbar, group panel, adaptive bar and pager) or a `Table` placed directly in a `Card`, or in the body of a `padding="none"` Card, drops its outer border and corners, so the Card is the frame. It keeps one line where it touches a header, actions or another part.
- 4024166: `ConfigProvider` (`@salmonui/core/config`) sets component defaults that are not theme or text for a subtree: `size`, `disabled`, field `variant` (`'outlined'`, `'filled'`, `'borderless'`, `'underlined'`), `renderEmpty`, `popupContainer`, `direction` and `spinnerIndicator`. Providers nest and merge entry by entry; a component's own prop wins, then its group or `Form`, then the nearest provider. `useConfig()` returns the merged values. The Config provider docs page lists which components read each setting.
- 4024166: Card shorthand props and a default EmptyState.
  
  - **Breaking:** `title` of `Card` is now its heading, not the HTML `title` attribute.
  - `Card`: `title`, `extra`, `cover` and `actions` build the parts of a plain card. Also loading, hoverable, borderless and inner looks, `Card.Grid` cells and an inset for `Tabs` placed directly in it.
  - **Breaking:** an `EmptyState` without an `icon` draws a small illustration, and without a title or description it says "No data" in the locale. `image={false}` leaves the picture out; `image` also takes a URL or a node, and `size` sets three sizes.
- 4024166: New `Compact` (`@salmonui/layout/compact`) joins fields, selects, pickers and buttons into one control, with addon cells and a shared `size`. The boxes of the controls read the new `--salmon-control-radius` variable before the `md` radius.
- 4024166: Grid and Stack additions.
  
  - `Grid.Item` takes a numeric `span` (`0` hides the item), `offset`, `order`, `grow` and `basis`, for a fixed 12 or 24 column system. `columns`, `span`, `offset` and `order` accept a value per breakpoint; `Grid` gains axis gaps, `align`, `justify` and `wrap`. Without them a Grid still drops columns by its own width.
  - `useBreakpoint` gives the same breakpoints in JavaScript.
  - `Stack` takes `rowGap`, `columnGap`, `around` and `evenly` in `justify`, a reversed `wrap`, a `separator` between children and a `render` prop.
- 4024166: New display components.
  
  - `Image` and `ImagePreviewGroup`: placeholder, load progress, fallback and a full-screen preview with zoom, drag, pinch, rotation, flips and keyboard control.
  - `Result`: status graphic, title, description, actions and detail for an outcome or a 404, 403 or 500 page.
  - `Watermark`: a repeated text or image layer that is restored when removed and carries into dialogs and drawers opened inside it.
- 4024166: Additions to existing layout components.
  
  - `List`: `items` with `renderItem`, header, footer, load-more and pagination bands, loading and empty states (an `EmptyState` for an empty array; `empty={null}` shows nothing), a border, sizes, dividers, a vertical item layout and a column grid. `ListItem` takes `actions` and `extra`; `ListItemMeta` lines up media, title and description.
  - `Table`: size, stripes, column borders and row hover.
  - `Timeline`: loading items, a pending entry, a side or color per item, the opposite column width and hollow dots.
  - `Avatar`: sizes per breakpoint, `srcSet`, `sizes`, `crossOrigin`, `draggable` and `onImageError`; text longer than two characters now shrinks to fit. `AvatarGroup` can wrap its "+N" avatar, for example in a popover.
- 4024166: New layout helpers.
  
  - `Masonry`: items of different heights placed in the shortest column, with gaps per breakpoint; items with a known `height` skip the measurement.
  - `Affix`: keeps content in view at the top or bottom edge of the window or a scroll container.
  - `BorderBeam`: a decorative light along a container's border, hidden with reduced motion and in forced colors.
  - `PageLayout`: a header, content and footer frame at least as tall as the screen, for pages without a sidebar.
- 4024166: New components for records and figures.
  
  - `Divider`: horizontal or vertical, solid, dashed or dotted, with an optional title.
  - `Descriptions`: the fields of one record as label and value pairs, with columns and spans per breakpoint, bordered and vertical layouts and three sizes.
  - `Statistic` and `StatisticTimer`: a titled value formatted in the locale, with precision, prefix, suffix, tones and a loading skeleton; the timer counts down to a time or up from one.
- 4024166: Splitter collapse buttons and resize options.
  
  - **Breaking:** a `collapsible` pane shows collapse and expand buttons on the separator on hover, on focus and on devices without hover. `collapsible={{ start: true, end: true, showButton: false }}` hides them.
  - `lazy` previews the separator and resizes on release; `onSeparatorDoubleClick`, `resetOnDoubleClick`, `handleIcon`, `unmountCollapsed` and `animated` are new.
  - With two collapsible panes around a separator, Enter expands the collapsed one, and the second pane's collapse button is in the Tab order.
- 4024166: New `Typography` family (`@salmonui/layout/typography`): `Text`, `Title`, `Paragraph` and `Link` with tones and decorations, a copy button, truncation by lines with expand, suffix and tooltip, and a `shimmer` for text in progress. Without `copyable` or `truncate` they render without client code.
- 4024166: Corner radii follow the nesting level of each component.
  
  - A framed container inside a Card, Dialog, Drawer or Popover (Data Grid, Table, Accordion, Calendar, Listbox, Message, the editors, Gantt, Scheduler, Kanban columns and others) takes the `md` radius instead of repeating the `lg` of its parent, through the new `--salmon-container-radius` variable. Popups and dialogs keep `lg`.
  - Rows of the Select, Combobox and TreeSelect popups, Listbox, TreeView, the Data Grid filter value list and the Pivot Table member list sit 4px from the frame with the `sm` radius, like Menu items; they were square and ran to the frame.
  - Segments of ToggleButtonGroup, the Scheduler view switcher, the QueryBuilder And / Or switch and the Gantt pane switcher, and other inner corners, are concentric with the corner around them.

### Patch Changes

- d93be0c: Table column headings now take the primary color by default, with the text, sort, filter and menu icons, the select-all checkbox, the resize handle and the focus ring colored automatically from it: near-white on a dark primary, near-black on a light one, at 4.5:1 or more for text and icons and 3:1 for the focus ring. This applies to the column headings of the Data Grid, Tree Grid and Pivot Table, the `Table` header row, the multi-column Combobox and the Gantt timeline (one header band with its grid pane). The Data Grid filter bar, summary and footer rows, the pivot grand total and the editor toolbars keep the neutral `--salmon-surface-header`. The table header surface (`surfaces.tableHeader`) now defaults to `'primary'`; set it to another hex color for a different header color. In the dark scheme a `'primary'` surface (the default table header, and a sidebar or app bar set to `'primary'`) takes the dark scheme's own primary (`--salmon-color-primary`, `#5c94a5` for a `#0e4d5c` seed) instead of the seed, so it stands apart from the dark rows, with its text and icons colored from that; a hex surface keeps one color in both schemes. Under `prefers-contrast: more` a surface whose text has under 7:1 moves its color away from the text until it has (the default blue header darkens to `#0f4cd3`). A nested `ThemeProvider` paints its tables with its own primary color. Adjacent column headings of the Data Grid (also Tree Grid and Pivot Table), the `Table` header row and the multi-column Combobox are separated by a short, vertically centered line in the header surface's border color, none after the last column; it takes no width, gives way to the resize line on hover and to the full-height lines of `gridLines` `'both'` and `'vertical'`. A sorted column heading (each one of a multi-column sort) takes the header surface's hover step, with its sort arrow in the header text color at 4.5:1 or more; the data cells keep the row colors.
  
  In forced-colors mode the Data Grid's built-in icons (sort, filter, column menu, group and detail toggles, pager arrows and the rest) paint with the system text colors. They used the theme color the system color replaced, so they disappeared on a light-text header or in the dark scheme.
- 276ec56: Even spacing on a list page. A `Container` pads all four sides by one gutter, the new public `--salmon-container-gutter` variable (16px; `--salmon-container-padding-block` and `--salmon-container-padding-inline` still override one axis): the inline padding was 16px to 32px and the block padding 24px. A `Stack` directly inside a Container defaults its gap to that gutter instead of 1rem, so the sections of a page sit as far apart as they sit from the sidebar and the app bar; a `gap` prop or `--salmon-stack-gap` still wins and nested Stacks keep their own default (1rem on the page, 12px inside a container such as a Card body). A `Card` without `padding` pads its parts 12px on both axes (the same as `sm`) instead of 8px block and 12px inline. The Data Grid toolbar and group panel pad 8px above and below their 32px controls instead of 4px, so a toolbar is 49px tall instead of 44px and its controls sit on whole pixels (they were 1.5px off center); the inline padding, in line with the header text, is unchanged.
- 4024166: A `Splitter` without `onResize` can be resized by pointer. A pane without a size no longer moves the separator away from the pointer, cancelled and rejected resizes put the rendered sizes back, and a separator next to a collapsed pane no longer resizes it. `DashboardLayout` calls a panel's own `onPointerDown`, `onKeyDown` and `onBlur`. A disabled Timeline item mutes its custom marker and opposite text.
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

- 67172a7: Add `padding` (`'none' | 'sm' | 'md' | 'lg'`, 0 to 1.5rem) to `Card`; without it the padding is unchanged. Add `fill` to `Container`: it takes the full height of its parent and becomes a flex column, so a `Stack` inside fills the height left.
- 0eddf3e: Container: `minHeight` (px or a CSS length, padding included) sets a minimum height. With `fill` the Container is then a flex column at least that tall whatever its parent's height, so a `Stack justify="center"` inside centers its content, such as a sign-in Card in the middle of the viewport (`<Container fill minHeight="100dvh" maxWidth="28rem">`). Without it nothing changes.
- bb17fc7: Add `Container` (`@salmonui/layout/container`), a server-component page wrapper: it pads its content and steps its width by the space it gets (not the viewport), centered: the full width below 640px, then 640, 768, 1024, 1280 and 1536px, which also holds on ultrawide screens. `maxWidth` sets one fixed cap instead (`'none'` for the full width); the `--salmon-container-max-inline-size`, `--salmon-container-padding-block` and `--salmon-container-padding-inline` variables change the defaults.
- e67207f: Add `Section` (`@salmonui/layout/section`), a server component: a titled part of a page that is not a form, rendered as a `<section>` with a heading `title` (`<h3>` by default, `level` to change it) and an optional `description`. The title names the section (`aria-labelledby` the heading when the Section has an `id`, otherwise a string title as `aria-label`; an `aria-label` or `aria-labelledby` passed in wins). It looks like `Form.Section`; like it, it adds no space between sections and does not lay the children out (put them in a `Stack` or a `Grid`).
- 987998d: Add `Stack` (`@salmonui/layout/stack`), `Grid` (`@salmonui/layout/grid`) and `EmptyState` (`@salmonui/layout/empty-state`), all server components. `Stack` lays children in a column or a row with a `gap`, `align`, `justify` and `wrap`; `Stack.Item grow` takes the space left, and in a vertical Stack with a set height the other children keep their content height (the Stack overflows instead of clipping a Card). `Grid` is a layout grid for fields and cards that drops columns as its own width shrinks (`columns`, `gap`; `Grid.Item` with `span="full"` and `align`); fields directly in the Grid and inside a `Grid.Item` fill the column without `fullWidth`. `EmptyState` is a centered placeholder with a `title`, an `icon`, an `action` and a description.
- 89b7f5f: Stack.Item: `minSize` (px or a CSS length) keeps the item at least that size on the Stack's main axis (block size in a vertical Stack, inline size in a horizontal one). A `Stack.Item grow` holding a `height="100%"` Data Grid, with content after it, keeps that height and the scrolling ancestor scrolls, instead of the item shrinking and the grid covering that content. With `verticalBelow` the larger minimum applies; without it nothing changes.
- 04d532b: Add `verticalBelow` to `Stack`: a horizontal Stack lays every child on its own full line while its own inline size is below the given width (pixels or a CSS length), pure CSS. `Stack` and `Container` get the page surface (`--salmon-surface-base`) as their background and scroll when they are shown full screen with `requestFullscreen`; a full-screen Stack also gets 16px of padding (`--salmon-stack-fullscreen-padding`).
- dbd6709: Add `Table` (`@salmonui/layout/table`), a server component: a native semantic `<table>` in a horizontally scrolling frame, styled to match the Data Grid (36px rows, 40px header, same borders and text). Write the children as native `thead`, `tbody`, `tr`, `th` and `td`; cells can hold input fields such as `TextField`, and Tab follows the native order. It has no sorting, paging, virtualization or selection: use the Data Grid for those.

### Patch Changes

- 9250b7f: `Container fill` keeps its bottom padding below the content when the content is taller than the parent: the Container had the parent's fixed height, so a Stack whose children overflowed it ran past the padding and, scrolled to the end, the last child touched the bottom of the scrolling area. The Container now starts at its content height (a `Stack.Item grow` counts only its `minSize`) and fills the parent when the content is shorter, so the Data Grid in a `Stack.Item grow` still fills the height left. With `minHeight` too, the Container is at least that tall and grows past it the same way.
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

- @salmonui/core@0.4.2

## 0.4.1

### Patch Changes

- Updated dependencies [93adff7]
  - @salmonui/core@0.4.1

## 0.4.0

### Patch Changes

- Updated dependencies [247647b]
  - @salmonui/core@0.4.0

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
