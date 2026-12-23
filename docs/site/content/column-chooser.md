---
title: Column chooser
description: A searchable dialog that shows and hides columns, opened from the toolbar, the column menu or the API.
category: Columns
order: 15
demos: [column-chooser, column-chooser-templates]
---

The column chooser lists the columns with a checkbox each. It
opens from the toolbar `'columnChooser'` item, anchored below the button,
from the `columnChooser` column menu item, or from
`api.openColumnChooser()`. Called with a viewport point,
`api.openColumnChooser({ x, y })` opens it there; without one it opens at
the start of the grid. `columnChooser={false}` drops the `columnChooser`
item from the column menu and disables the toolbar item.

## Search

A search box above the list narrows the columns by header text.
`columnChooser={{ searchOperator }}` picks the match: `'contains'`
(default), `'startsWith'`, `'endsWith'` or `'equal'`. `searchable: false` removes the
box (`enableSearching`), `ignoreAccents: true` folds diacritics so
`categorie` finds "Catégorie" (`ignoreAccent`), and `debounce` delays the
filtering while typing (`immediateModeDelay`; Enter applies at once).

## Applying changes

In the default `mode: 'confirm'` the checkboxes are a draft: OK applies the
changes and Cancel discards them. `mode: 'immediate'`
applies every toggle at once. Either way the grid raises the cancelable
`onBeforeColumnVisibilityChange` and then `onColumnVisibilityChange` with
the hidden and shown columns, and `onBeforeColumnChooserOpen` fires before
the chooser opens with the listed `columns` (call `preventDefault()` to
keep it closed). The chooser is a labelled `role="dialog"`: focus
moves into it, Escape closes it and returns focus to the element that
opened it.

`showResetButton: true` adds a Reset button to the footer. It returns every
listed column to the visibility of its definition (`hidden` in `columns`),
the visibility `api.resetState()` returns to; column order and widths stay
as they are (`api.resetState()` resets those too). In `'confirm'`
mode Reset changes the draft and OK applies it; in `'immediate'` mode it
applies at once. Its text is the `resetColumns` locale key.

A column with `hideable: false` is left out of the list, so the chooser can
never hide it. Under
stacked headers the list is an indented tree of the groups and their
leaves; a group checkbox toggles all of its leaves.

<!-- demo: column-chooser -->

## Templates

`renderHeader` adds content above the search box and `renderFooter`
replaces the OK / Cancel buttons (and Reset); `renderChooser` replaces the search box
and the list.
Each receives the listed `columns` (`field`, `header`, draft `hidden`,
`matches`, and the public `column` view), the `searchText` and
`setSearchText(text)`, `setHidden(fields, hidden)`, `apply()`, `close()`,
and `defaultContent`
(the built-in part it replaces), so a template can decorate the built-in UI
instead of rebuilding it.

<!-- demo: column-chooser-templates -->

## Default column settings

`defaultColumn` fills the fields a column definition leaves out, such as
`width`, `minWidth` or `hideable`; the column's own fields win. It does not
apply to the selection, row number, command, row drag and detail toggle
columns.

```tsx
<DataGrid defaultColumn={{ width: 140, minWidth: 80 }} columns={columns} data={rows} />
```

## Hiding columns on small screens

`visibleFrom: 'sm' | 'md' | 'lg' | 'xl' | '2xl'` hides a column while the
viewport is narrower than 640, 768, 1024, 1280 or 1536 px. The server renders
every column; the breakpoint applies after mount, without visibility events. A
column with `hidden: true` stays hidden.

A user's choice wins over the breakpoint. A column shown (chooser, column menu
or `api.showColumns`) while its breakpoint hides it stays shown at every
width; a column hidden by the user stays hidden at every width. Showing it
again on a wide viewport hands it back to the breakpoint, and so does Reset in
the chooser. `getState()` and `persistState` hold the user's choices only,
never a column that the breakpoint hides.

## API reference

[`DataGridColumnChooser`](/docs/reference/data-grid/DataGridColumnChooser)
lists the `columnChooser` options and
[`DataGridColumnChooserContext`](/docs/reference/data-grid/DataGridColumnChooserContext)
the template context;
[`DataGridColumnChooserOpenEvent`](/docs/reference/data-grid/DataGridColumnChooserOpenEvent)
and [`DataGridColumnVisibilityChangeEvent`](/docs/reference/data-grid/DataGridColumnVisibilityChangeEvent)
are the event payloads, and `openColumnChooser` is on
[`DataGridApi`](/docs/reference/data-grid/DataGridApi).