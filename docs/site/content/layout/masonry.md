---
title: Masonry
description: Columns of items with different heights; each item goes to the shortest column.
category: Containers
order: 8
demos: [masonry]
---

`Masonry` lays out items of different heights (cards, pictures) in equal
columns, each item in the column that is shortest so far. It lives in
`@salmonui/layout/masonry` with its own stylesheet. For rows of equal
columns use [Grid](/docs/layout/grid).

```tsx
import { Masonry } from '@salmonui/layout/masonry';
import '@salmonui/layout/masonry/styles.css';

export function Wall({ notes }: { notes: { id: string; text: string }[] }) {
  return (
    <Masonry columns={{ base: 1, sm: 2, lg: 4 }}>
      {notes.map((note) => (
        <article key={note.id}>{note.text}</article>
      ))}
    </Masonry>
  );
}
```

<!-- demo: masonry -->

## Items

Each child is one item. `Masonry.Item` (also exported as `MasonryItem`)
sets the column or the div attributes of one of them; in a Server Component
use the named export.

`items` is the data form and wins over `children`: `{ key, column?,
height?, children?, data? }`. An item shows its `children`, else
`renderItem(item, { index })`.

An item added after the first layout fades in and a removed one fades out;
with reduced motion they appear and disappear at once.

The DOM order is the item order, whatever the columns, so keyboard focus
and screen readers follow that order.

## Columns and gaps

`columns` is a number (default 3) or counts by viewport breakpoint, mobile
first: `base`, `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px) and
`2xl` (1536px). A breakpoint you leave out keeps the smaller one's count;
`base` is 1 when left out.

`gap` uses the numbering of [Stack](/docs/layout/stack#gap) (default `4`,
1rem; 12px inside a container, see [Spacing](/docs/layout/spacing)).
`columnGap` and `rowGap` override it on one axis. Each also takes one value
per breakpoint, like `columns`: `gap={{ base: 2, md: 4 }}`. `--salmon-masonry-gap`
sets the default for a subtree.

## A column per item

`column` (from 0) keeps an item in that column; past the last column it
takes the last one. `onLayoutChange` reports `{ key, column }` for every
item when the assignment changes. Store those columns in `items` to keep
items in place while others are added or removed.

## Server rendering

The server renders a CSS grid with the same columns and gaps, so there is
content and no script before hydration. After hydration the items are
measured and moved to their columns, and they are placed again whenever the
masonry or an item changes size (an image loads, content grows), so there
is nothing to switch on. With a `columns` number, an item that has a
`column` is in that column from the start. Printing uses the grid.

With a `height` in px on every entry of `items` the server render is placed
already, at every breakpoint. An item with a `height` takes that height and
is not measured.

`classNames` and `styles` take `item`; `className` and `style` reach the
masonry.

API reference: [`@salmonui/layout/masonry`](/docs/reference/layout/masonry).
