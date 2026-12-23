---
title: List
description: The display list for read-only content, a server-component ul or ol with item rows that compose Avatar and badges; selection lists are Listbox.
category: Display
order: 30
demos: [list, listview, listview-options, listview-remote]
---

`List` is a styled `<ul>` (or `<ol>` with `ordered`) for content that is
only displayed. It has no JavaScript behavior and renders in React Server
Components. It lives in `@salmonui/layout/list` with its own stylesheet.

```tsx
import { List, ListItem } from '@salmonui/layout/list';
import { Avatar } from '@salmonui/layout/avatar';
import '@salmonui/layout/list/styles.css';
import '@salmonui/layout/avatar/styles.css';

<List aria-label="People">
  <ListItem>
    <Avatar name="Ada Lovelace" size="sm" shape="circle" />
    Ada Lovelace
    <span className="salmon-list-item-description">Mathematician</span>
  </ListItem>
</List>;
```

<!-- demo: list -->

- `.salmon-list-item` is a wrapping flex row, so an `Avatar`, the text and
  a trailing badge or time line up; a child with
  `.salmon-list-item-description` wraps onto its own secondary line.
- Items are separated by a thin line (`dividers={false}` removes it).
- `List.Item` is the same component as `ListItem`, `List.Meta` the same as
  `ListItemMeta`.

## Data items

`items` with `renderItem` renders one item per entry and replaces
`children`. A returned `ListItem` element is used as is; anything else is
wrapped in one, and `null` leaves the item out. `getItemKey` gives the React
key (default: the key of the returned element, else the index).

```tsx
<List
  aria-label="People"
  items={people}
  getItemKey={(person) => person.id}
  renderItem={(person) => (
    <ListItem actions={[<a href={`/people/${person.id}`}>Edit</a>]} extra={person.joined}>
      <List.Meta
        media={<Avatar name={person.name} shape="circle" />}
        title={person.name}
        description={person.role}
      />
    </ListItem>
  )}
/>
```

`ListItemMeta` lines up a picture (`media`), a `title` and a
`description`. On `ListItem`, `actions` is a row of controls split by short
lines and `extra` sits at the inline end; with either one the children are
wrapped in `.salmon-list-item-main`. The items of an `ordered` list are not
flex rows, so there these parts stack.

## Appearance and layout

| Prop | Values | Default |
| --- | --- | --- |
| `bordered` | a framed surface around the list and its bands | `false` |
| `size` | `'sm' \| 'md' \| 'lg'` (item padding) | `'md'` |
| `dividers` | lines between the items | `true` |
| `layout` | `'horizontal'`, or `'vertical'` (actions under the content, `extra` at the inline end) | `'horizontal'` |
| `columns` | a grid of up to this many columns, without lines | one item per row |
| `gap` | gap of the grid: steps of 0.25rem, or a CSS length | `4`; 12px inside a container (see [Spacing](/docs/layout/spacing)) |

The grid drops columns as the list itself narrows, never below a column of
16rem (`--salmon-list-min-column-size`).

## Header, footer, paging and states

`header` and `footer` are bands above and below the list. `loadMore` is
centred below it and `pagination` sits at the inline end; the list does not
page by itself. When `items` is an empty array no `<ul>` is rendered and
`empty` shows, by default an [EmptyState](/docs/layout/empty-state);
`empty={null}` shows nothing. `loading` sets `aria-busy`: without items it shows three
skeleton rows, with items it dims them and blocks the pointer.

When it is empty, or with any of `header`, `footer`, `loadMore`, `pagination`, `empty`,
`loading` or `bordered`, the list sits in a `<div class="salmon-list-frame">`.
`className`, `style`, `aria-*` and every other DOM prop stay on the `<ul>` /
`<ol>`, as on [Table](/docs/layout/table).

```tsx
import { EmptyState } from '@salmonui/layout/empty-state';
import { Pager } from '@salmonui/navigation/pager';
import '@salmonui/layout/empty-state/styles.css';
import '@salmonui/navigation/pager/styles.css';

<List
  bordered
  aria-label="Orders"
  header="Orders"
  loading={loading}
  items={orders}
  renderItem={(order) => order.title}
  empty={<EmptyState title="No orders" />}
  pagination={<Pager totalCount={total} pageSize={20} page={page} onPageChange={(e) => setPage(e.page)} />}
/>
```

The [Pager](/docs/navigation/pager) comes from `@salmonui/navigation`; the
list itself does not depend on it.

`List` is for display only. A list the user selects from, checks or navigates with the arrow keys is
`Listbox` ([Listbox](/docs/dropdowns/listbox)), which carries the APG
Listbox keyboard model, selection, virtualization and remote data.

## Interactive items

Items may hold controls: buttons inside a `ListItem` stay in the page's
Tab order, with no roving focus to learn.

```tsx
import { Button } from '@salmonui/buttons/button';

<List aria-label="Invitations">
  <ListItem>
    <Avatar name="Ada Lovelace" size="sm" shape="circle" />
    Ada Lovelace
    <Button size="sm" variant="outline">Accept</Button>
  </ListItem>
</List>
```

## Selectable lists

A selectable list is a `Listbox` from `@salmonui/dropdowns/listbox`. Its props
cover the list features:

- `data` takes objects, strings or numbers; a primitive is its own value
  and label. It can also be an `@salmonui/data` source with
  `query`: range reads, abortable.
- `getItemValue`, `getItemLabel` and `getItemGroup` read the item fields;
`getItemIcon` adds an icon; `isItemDisabled`
  disables items reactively.
- `getItemProps` sets per-item attributes (`title`, `className`, `style`,
  `data-*`).
- `getItemGroup` with `renderGroupHeader` groups items; group headers are
  sticky when virtualized.
- `renderItem({ item, label, selected, active, disabled })` renders each
  item.
- `value` / `defaultValue` / `onValueChange` (`event.items`) hold the
  selection; `multiple` with an array `value` selects several
  items.
- `indicator="checkbox"` shows checkboxes, with
  `indicatorPosition: 'start' | 'end'` (logical, mirrors in RTL); check items through a
  controlled `value`, `showSelectAll` or Ctrl+A.
- `virtualization` renders only the visible items (fixed item height; on
  above 100 items); `maxVisibleItems`, `style` and `className`
  size the list.
- Loading and errors: `aria-busy` with `renderLoading`,
  `renderError({ error, retry })`, `onLoadError` and `renderEmpty`.
A remote source loads ranges while scrolling, and `onScroll`
  passes through.
- The keyboard follows APG Listbox: arrows, Home / End, Space, Ctrl+A,
  Shift+arrows and type-ahead.
- `disabled` disables the whole list; `className` /
  `classNames` / `styles`, the inherited `dir` and `localeText` cover
  styling, RTL and localization.

```tsx
import { Listbox } from '@salmonui/dropdowns/listbox';
import '@salmonui/dropdowns/listbox/styles.css';

<Listbox
  aria-label="Contacts"
  data={contacts}
  getItemValue={(c) => c.id}
  getItemLabel={(c) => c.name}
  getItemGroup={(c) => c.team}
  getItemProps={(c) => ({ title: c.email })}
  multiple
  indicator="checkbox"
  value={checked}
  onValueChange={setChecked}
/>
```

<!-- demo: listview -->

Checkboxes at the inline end are `indicatorPosition="end"`; the position
is logical, so RTL mirrors it.

Icons, per-item attributes, single selection, a fixed height and the
disabled state:

<!-- demo: listview-options -->

A remote source read in ranges, with virtualization, loading and error
states:

<!-- demo: listview-remote -->

The Listbox keyboard model, selection events and every other prop are on
the [Listbox](/docs/dropdowns/listbox) page.

### Not included

These behaviors are left to the application on purpose, because the data
belongs to the application and React owns the lifecycle.

**Hiding items.** Pass a filtered array:
`data={items.filter((item) => item.visible)}`.

**Adding, removing and finding items.** There are no item
mutation methods. Keep items in state, update them with `setItems(...)`,
and look items up in that array.

**Header.** `Listbox` has no built-in header. Render a heading and
connect it:

```tsx
<h2 id="contacts">Contacts</h2>
<Listbox aria-labelledby="contacts" data={contacts} />
```

**Sorting.** There is no sort option; sort once where the data
lives: `data.toSorted(byName)`, or `query={{ sorting: [{ columnId: 'name',
direction: 'asc' }] }}` on a remote source.

**Nested lists.** Drill-down navigation through child lists is a
mobile navigation pattern rather than a list behavior. Use
[TreeView](/docs/navigation/tree-view) for hierarchical selection, or keep a
`path` state, render the current level in a `Listbox`, and add your own back
button.

**Nested-list animation.** With no nested navigation, there is no
slide animation to configure.

**Item height refresh.** The virtual list uses one fixed item
height, so there is no per-item height to refresh. Set
`virtualization={false}` for lists whose items differ in height.

**HTML encoding.** Content is `ReactNode` and HTML strings are
never parsed, so there is nothing to encode or sanitize. Write JSX in
`renderItem`.

**Persistence.** There is no built-in persistence: `localStorage`
is not readable on the server, so a persisted selection would cause a
hydration mismatch. Save `value` in `onValueChange` and pass it back as a
controlled prop.

**Lifecycle.** A React component unmounts with the tree, so there
is no destroy method: use conditional rendering, and put setup code in an
effect or a ref callback.

API reference: [`@salmonui/layout/list`](/docs/reference/layout/list) and
[`@salmonui/dropdowns/listbox`](/docs/reference/dropdowns/listbox).
