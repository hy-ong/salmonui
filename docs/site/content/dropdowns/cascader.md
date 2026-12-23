---
title: Cascader
description: Cascader from @salmonui/dropdowns/cascader - pick a path through nested data, one column per level, with multiple checks, search, lazy levels and an inline panel.
category: Components
order: 75
demos: [cascader, cascader-multiple, cascader-panel]
---

`Cascader` is the [Select](/docs/dropdowns/select) trigger with a popup that
opens one column per level. Its value is the path of item values from the
top level down.

```tsx
import { Cascader } from '@salmonui/dropdowns/cascader';
import '@salmonui/dropdowns/cascader/styles.css';

<Cascader label="District" data={places} defaultValue={['tw', 'tnn', 'anping']} />
```

The server renders the trigger, the value and (with `name`) the hidden form
`<select>`; the popup is a lazy chunk. Every prop is listed in the
[API reference](/docs/reference/dropdowns/cascader).

<!-- demo: cascader -->

## Data

`data` is nested. The accessors read common field names by default:
`getItemValue` (`item.value`, else `item.id`), `getItemLabel` (`item.label`,
else `item.text`), `getChildren` (`item.children`) and `isItemDisabled`
(`item.disabled === true`; a disabled parent disables its subtree). Values
are unique among siblings; the same value may appear under different
parents.

## Value

`value` / `defaultValue` / `onValueChange(value, event)`: a path or `null`,
and with `multiple` an array of paths. The event is
`{ source, reason, previousValue, items }`: `items` holds the items along
the path (one list per path with `multiple`), and `previousValue` is the
array of paths selected before. A level that is not loaded shows its value,
and stays in a multiple value until it is cleared or its branch is toggled.

Only leaves can be chosen unless `changeOnSelect` is set: then a click on a
parent commits its path and keeps the popup open, and a double-click commits
and closes. `expandOn="hover"` opens a column when the pointer rests on its
parent.

## Multiple

<!-- demo: cascader-multiple -->

Checks of parents and descendants follow each other
(`checkPropagation="none"` turns that off). `checkedStrategy` shapes the
value: `'parent'` (default) reports a fully checked branch as its topmost
node, `'child'` the checked leaves, `'all'` every checked node. A check that
would exceed `maxSelected` changes nothing. `valueDisplay` is `'chips'`
(default), `'text'` or `'count'`; `maxVisibleValues` takes a number or
`'responsive'` (as many chips as fit on one line of the control or, without
a set width, of its container), `renderPath({ items, labels })` renders one path and
`renderMoreValues({ count, paths })` the "+N" of the paths left out. Each
chip has a remove icon for the pointer (`reason: 'remove'`); with the
keyboard, uncheck the path in the popup.

## Search

With `searchable`, text replaces the columns with the matching paths: leaves
only, or every level with `changeOnSelect` or `multiple`. `searchOperator`
is `'contains'` (default), `'startsWith'`, `'endsWith'` (matching any label
of the path) or `(path, text) => boolean`. `searchSort`, `matchCase`,
`ignoreAccents`, `maxResults` (default 50) and `highlightMatches` apply.
Levels that are not loaded are not searched.

## Lazy levels

`hasChildren(item)` shows an arrow before the children are known, and
`loadChildren(item, { signal, path })` returns them. A rejected load shows
an error with a Retry button and calls `onLoadError(error, item)`.

## Inline panel

`CascaderPanel` renders the columns without a trigger, search or popup. Its
`role="tree"` root takes focus and the same keys, and the server renders the
columns of the value.

<!-- demo: cascader-panel -->

## Keyboard

| Key | Action |
| --- | --- |
| Arrow Down / Up, Enter, Space | Open the closed popup |
| Arrow Down / Up | Move within the column |
| Arrow Right / Left | Open and enter the next column / go back (mirrored in RTL) |
| Home / End | First / last row of the column |
| Page Down / Page Up | `maxVisibleItems` rows down / up, also in search results |
| Enter | Choose; a parent that cannot be chosen opens |
| Space | Toggle the checkbox (`multiple`) |
| Letters | Move to the next matching row of the column |
| Escape | Clear the search, then close |
| Tab | Close and move focus on |
| Delete / Backspace | Clear the closed control (`clearable`, on by default) |

## Forms

With `name`, a hidden `<select>` submits each path as a JSON array, such as
`["tw","tnn","anping"]`.

## Accessibility

The popup is a `role="tree"` with a `group` per column; a parent owns the
column it opens (`aria-owns`). Rows are `treeitem`s with `aria-level`,
`aria-setsize`, `aria-posinset`, `aria-expanded` and `aria-selected` or
`aria-checked`. Focus stays on the trigger or search field
(`aria-activedescendant`).

## Appearance

`size`, `variant`, `warning`, `fullWidth`, `startAdornment`, `endAdornment`,
`placement`, `matchTriggerWidth` and `icons` (`trigger`, `clear`, `remove`,
`loading`) work as on [Select](/docs/dropdowns/select).
`onPopupScroll(event)` reports the scrolling of a column or of the search
results, and `onScrollToEnd(path)` the column that reached its end: `path`
leads to its parent and is empty for the first column.
`classNames` / `styles` reach `root`, `trigger`, `value`, `chip`, `popup`,
`columns`, `column`, `item` and `search`. Texts come from `localeText` over
`CASCADER_DEFAULT_LOCALE_TEXT`.
