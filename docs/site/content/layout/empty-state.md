---
title: Empty State
description: A server-component centered placeholder for a view with nothing to show, with an illustration or icon, a title, a description and an action.
category: Containers
order: 8
demos: [layout-empty-state]
---

`EmptyState` is a centered placeholder for an empty view. It lives in
`@salmonui/layout/empty-state` with its own stylesheet and renders in React
Server Components. Its props follow [Message](/docs/notifications/message):

- `title`: the heading line.
- `image`: the illustration above the title, decorative (`aria-hidden`).
  Without it a small built-in drawing in the theme's colors shows. A string is
  an image URL, a node is used as is, and `image={false}` leaves it out.
- `icon`: your own icon in place of the illustration.
- `size`: `'sm'`, `'md'` (default) or `'lg'`.
- `action`: usually a `Button`.
- children: the description.

Without a title and a description it says "No data": `<EmptyState />` is a
complete empty state. The text is `localeText.noData`, or the `emptyState` entry
of a [LocaleProvider](/docs/data-grid/locale-provider); it is the only
part that needs JavaScript, and only when it shows.

```tsx
import { EmptyState } from '@salmonui/layout/empty-state';
import { Button } from '@salmonui/buttons/button';
import '@salmonui/layout/empty-state/styles.css';

<EmptyState title="No orders" icon={<OrdersIcon />} action={<Button tone="primary">New order</Button>}>
  Orders you create appear here.
</EmptyState>
```

<!-- demo: layout-empty-state -->

The parts are `.salmon-empty-state-icon`, `-title`, `-description` and
`-action`, each rendered only when it has content. The text is the secondary text
color, with 24px block and 12px inline padding, the same as the Data Grid's
own empty row.

## In a Data Grid

Pass it to the Data Grid's `renderEmpty`. Inside it the padding drops to 0,
because the grid's empty cell is already padded: the cell sets the
`--salmon-empty-state-padding` variable, which any container that pads its
content can set the same way.

```tsx
<DataGrid
  renderEmpty={() => (
    <EmptyState title="No orders">Orders you create appear here.</EmptyState>
  )}
  …
/>
```

`renderEmpty` is described in [Data sources](/docs/data-grid/data-sources#empty-state).
The built-in empty states of other components are unchanged.

API reference: [`@salmonui/layout/empty-state`](/docs/reference/layout/empty-state).
