---
title: Descriptions
description: A server-component list of the labeled fields of one record, with responsive columns and spans, bordered and vertical layouts and three sizes.
category: Display
order: 44
demos: [descriptions]
---

`Descriptions` shows the fields of one record as label and value pairs in a
`<dl>`. It has no client code, so it renders in React Server Components. It
lives in `@salmonui/layout/descriptions` with its own stylesheet.

```tsx
import { Descriptions } from '@salmonui/layout/descriptions';
import '@salmonui/layout/descriptions/styles.css';

<Descriptions
  title="Order"
  bordered
  items={[
    { label: 'Order number', children: 'SO-10482' },
    { label: 'Customer', children: 'Northwind Traders' },
    { label: 'Address', children: '48 Harbor Road, Portland', span: 'filled' },
  ]}
/>;
```

<!-- demo: descriptions -->

## Items

`items` is an array of `{ key, label, children, span, className, style,
classNames, styles }`. Give every value a `label`: an item without one renders
no `<dt>`, and its value takes the whole cell.

## Columns and spans

- `columns`: a number, or an object by breakpoint. Default
  `{ base: 1, sm: 2, md: 3 }`.
- `span`: the columns an item takes, a number or an object by breakpoint.
  Default 1. `'filled'` takes the rest of its row.

The breakpoints are viewport widths: `base` (0), `sm` (40rem), `md` (48rem),
`lg` (64rem), `xl` (80rem) and `2xl` (96rem). A breakpoint left out keeps the
value of the smaller one, and 1 applies below the first one given.

An item wider than what is left of its row shrinks to fit. The last item of
the last row is widened to fill it. The layout is computed on the server, so
the server markup is the final one.

## Appearance

- `title`, `level` (heading level, default 3) and `extra` form the header.
- `bordered` draws a frame and cell borders and fills the label cells.
- `layout`: `'horizontal'` (default, label beside the value) or `'vertical'`
  (label above it).
- `size`: `'sm'`, `'md'` (default) or `'lg'`.
- `colon` (default `true`) puts a colon after each label in the horizontal
  layout without borders.

## Accessibility

The title names the list: with an `id` the heading gets the id `<id>-title`
and the `<dl>` is `aria-labelledby` it; without one a string or number title
becomes its `aria-label`. An `aria-label` or `aria-labelledby` you pass wins
and is set on the `<dl>`.

## CSS hooks

`className` and `style` reach the root `<div>`; `classNames` and `styles`
reach the parts `header`, `title`, `extra`, `list`, `item`, `label` and
`content`. The hooks are `.salmon-descriptions` (`data-size`, `data-layout`,
`data-bordered`, `data-colon`), `.salmon-descriptions-header`,
`.salmon-descriptions-title`, `.salmon-descriptions-extra`,
`.salmon-descriptions-list`, `.salmon-descriptions-item`,
`.salmon-descriptions-label` and `.salmon-descriptions-content`.

API reference: [`@salmonui/layout/descriptions`](/docs/reference/layout/descriptions).
