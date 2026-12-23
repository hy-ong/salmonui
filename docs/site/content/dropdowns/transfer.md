---
title: Transfer
description: Move items between two lists with checkboxes, select all, search, paging, one-way mode and custom list content.
category: Components
order: 80
demos: [transfer, transfer-custom]
---

`Transfer` shows the items that can be chosen on one side and the chosen
ones on the other, with buttons that move the checked items. It ships from
its own subpath:

```tsx
import { Transfer } from '@salmonui/dropdowns/transfer';
import '@salmonui/dropdowns/transfer/styles.css';
```

For two lists that reorder their items or accept drag and drop, use the
[dual list recipe](/docs/dropdowns/dual-list).

<!-- demo: transfer -->

## Data and value

`data` holds the items of both lists. Items are read like
[Listbox](/docs/dropdowns/listbox) items: `value`, `label` and `disabled`,
or `getItemValue`, `getItemLabel` and `isItemDisabled`.

`value` (or `defaultValue`) holds the keys of the target list, which shows
them in that order; the source list shows the other items in `data` order.
Moving items to the target puts them before the ones already there. A key
without an item in `data` is not listed, but stays in `value`. Disabled
items cannot be moved.

`onValueChange(value, event)` reports the new keys. `event` has the moved
`values` and `items`, the list they moved `to` (`'source'` or `'target'`),
the `previousValue` and the input `source`.

The checked items are a second state, `selection` (or `defaultSelection`)
with `onSelectionChange`, shaped `{ source, target }`. Moving items clears
the checks of the list they left.

## Headers, search and paging

`titles` names the lists, and `actionLabels` adds text to the move
buttons. Each header has a select-all checkbox (`showSelectAll`) over the
enabled items that match the search, on every page, and a count of the
checked and total items of the list; `renderSelectAllLabel` replaces the
count.

`searchable` adds a search field to each list. `searchOperator` is
`'contains'` (default), `'startsWith'`, `'endsWith'` or a predicate
`(item, text, side)`; `matchCase` and `ignoreAccents` adjust the built-in
operators. Checks are kept while items are hidden by the search.

`pageSize` pages each list.

## One-way

With `oneWay` the target list has no checkboxes: each row has a remove
button, and only the button towards the target is shown.

## Narrow containers

In a container narrower than 28rem the lists stack, the source above the
target.

## Custom content

`renderItem` draws the content of an option and `renderFooter` adds a
footer to a list. `renderList` replaces a list, for example with a table or
a tree; return `undefined` to keep the default list for that side. It gets
the filtered `items`, the `selectedValues`, `onItemSelect`,
`onItemsSelect`, `onItemsRemove`, `labelId` and `listRef`. A replaced list
is not paged. In one-way mode draw the remove buttons of the target list
yourself: `onItemsRemove(values)` moves the items back.

After a move, focus goes to the list that received the items. For a replaced
list that is the scroll container around it, or the element you give
`listRef` (it needs a `tabIndex`).

<!-- demo: transfer-custom -->

`invalid` and `warning` color the frames, `disabled` disables
the whole control and `fullWidth` stretches it over its container. Texts
come from `localeText` or the locale provider.
