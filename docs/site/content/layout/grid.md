---
title: Grid
description: A server-component layout grid for form fields and cards that drops columns as its own width shrinks.
category: Containers
order: 7
demos: [grid, grid-spans]
---

`Grid` is a layout grid for form fields and cards, not a data table; for
tabular data see [Data Grid](/docs/data-grid/columns). It lives in
`@salmonui/layout/grid` with its own stylesheet.

```tsx
import { Grid } from '@salmonui/layout/grid';
import { TextArea, TextField } from '@salmonui/inputs/text-field';
import '@salmonui/layout/grid/styles.css';

export function Profile() {
  return (
    <Grid>
      <TextField label="First name" />
      <TextField label="Last name" />
      <Grid.Item span="full">
        <TextArea label="Notes" rows={3} />
      </Grid.Item>
    </Grid>
  );
}
```

<!-- demo: grid -->

## Columns

`columns` is the most columns (default 2) and `gap` the space between
rows and columns (the same numbering as [Stack](/docs/layout/stack#gap),
default `4`, 1rem; 12px inside a container such as a Card body or a Dialog
body, see [Spacing](/docs/layout/spacing)).

Grid drops columns as **its own width** shrinks, not the viewport's, so
the same form works in a Dialog, a Drawer or the page. Each column is at
least 16rem (256px) wide. With the defaults (2 columns, 1rem gap) the grid
has two columns from 528px wide (2 x 256 + 16) and one column below.

An object sets the exact number of columns per viewport breakpoint instead,
and the Grid then no longer drops columns by its own width:
`columns={{ base: 1, md: 3 }}`. The breakpoints are the Tailwind CSS ones
(`sm` 40rem, `md` 48rem, `lg` 64rem, `xl` 80rem, `2xl` 96rem; `base` is
below `sm`), and a breakpoint without an entry keeps the next smaller one's.

`rowGap` and `columnGap` set one axis and win over `gap`. `align` aligns the
items of a row (`'start'`, `'center'`, `'end'`, `'stretch'`, `'baseline'`).

| Variable | Effect |
| --- | --- |
| `--salmon-grid-min-column-size` | the minimum column width, default 16rem |
| `--salmon-grid-columns` | the default for `columns` in a subtree |
| `--salmon-grid-gap` | the default for `gap` in a subtree |

It is pure CSS: a single `<div class="salmon-grid">` and a server
component.

## Fields fill the column

A direct child of the Grid and the content of a `Grid.Item` fill the
column, so fields need no `fullWidth`. A `Switch` or `Checkbox` keeps the
width of its control and label in both places, so a press beside it does
not toggle it. Several children in one `Grid.Item` stack one per row, each
as wide as the cell, with no gap between them (put a
[`Stack`](/docs/layout/stack) inside for a gap).

## Grid.Item

`Grid.Item` (also exported as `GridItem`) is a cell for spanning a row or
aligning one item.

- `span="full"` takes a whole row at every column count (a `TextArea`, a
  section heading) and never overflows a single column.
- `span`, `offset` and `order` as numbers place the item in a fixed column
  system, see [Spans](#spans).
- `align` (`'start'`, `'center'`, `'end'`, `'stretch'`) is the block
  alignment of one cell in its row. By default the cell is as tall as the
  row with its content at the top, so labelled fields in a row line their
  inputs up even when one shows a description or an error below.

For a `Switch` or `Checkbox`, which has no label above it, beside a
labelled `TextField`, wrap it in `<Grid.Item align="end">` so it sits level
with the input instead of at the top of the row:

```tsx
<Grid.Item align="end">
  <Switch>Active</Switch>
</Grid.Item>
```

`end` aligns with the bottom of the row, so when a neighbour shows a
message below its input (an error or a description) the Switch moves down
with it. Put such fields in their own row.

## Spans

With a numeric `span`, `offset` or `order` on any item, the Grid keeps its
`columns` at every width and each item takes its share of them. That is the
usual 12 or 24 column system, without separate row and column components:

```tsx
<Grid columns={24}>
  <Grid.Item span={{ base: 24, md: 16 }}>…</Grid.Item>
  <Grid.Item span={{ base: 24, md: 8 }}>…</Grid.Item>
  <Grid.Item span={12} offset={6}>…</Grid.Item>
</Grid>
```

<!-- demo: grid-spans -->

- `span` is the number of columns, at most all of them. An item, or another
  child, without one takes a single column.
- `span={0}` hides the item, at one breakpoint with
  `span={{ base: 0, md: 8 }}`.
- `grow` gives the item the space left in its row (`true`), or a number of
  shares of it. `basis` is a width of its own in place of columns: pixels, a
  CSS length or `'auto'`.
- `offset` leaves columns empty before the item, and `order` moves it among the
  others visually; screen readers and the Tab key keep the DOM order.
- `span`, `offset` and `order` take a number, or one per viewport breakpoint
  (`{ base: 24, md: 12 }`).
- On the Grid, `justify` (`'start'`, `'center'`, `'end'`, `'between'`,
  `'around'`, `'evenly'`) distributes a row that does not fill the columns,
  and `wrap={false}` keeps all items on one row.

```tsx
<Grid columns={24}>
  <Grid.Item basis={200}>…</Grid.Item>
  <Grid.Item grow>…</Grid.Item>
</Grid>
```

## The breakpoint in JavaScript

`useBreakpoint` from `@salmonui/layout/use-breakpoint` returns the current
viewport breakpoint, for a choice CSS cannot make (a different component on a
narrow screen):

```tsx
'use client';
import { useBreakpoint } from '@salmonui/layout/use-breakpoint';

const { current, md } = useBreakpoint(); // current: 'base' | 'sm' | …
return md ? <OrdersGrid /> : <OrdersList />;
```

The server render and hydration see `'base'` with every flag `false`, so the
first paint is the narrow version. Layout alone belongs in CSS or the props
above.

API reference: [`@salmonui/layout/grid`](/docs/reference/layout/grid) and
[`@salmonui/layout/use-breakpoint`](/docs/reference/layout/use-breakpoint).
