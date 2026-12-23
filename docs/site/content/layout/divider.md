---
title: Divider
description: A server-component line between content, horizontal or vertical, solid, dashed or dotted, with an optional title at the start, center or end.
category: Display
order: 42
demos: [divider]
---

`Divider` separates content with a line. It has no client code, so it renders
in React Server Components. It lives in `@salmonui/layout/divider` with its
own stylesheet.

```tsx
import { Divider } from '@salmonui/layout/divider';
import '@salmonui/layout/divider/styles.css';

<>
  <Divider />
  <Divider titleAlign="start">Shipping</Divider>
  <a href="/help">Help</a>
  <Divider orientation="vertical" />
  <a href="/terms">Terms</a>
</>;
```

<!-- demo: divider -->

## Line

- `orientation`: `'horizontal'` (default) or `'vertical'`, a short line
  between inline content. In a flex row, set `align-self` to place it.
- `variant`: `'solid'` (default), `'dashed'` or `'dotted'`.
- `size` is the margin around the line. Horizontal dividers use `'none'`,
  `'sm'` (0.5rem), `'md'` (1rem, default) or `'lg'` (1.5rem) above and below.
  Vertical dividers use 0, 0.25rem, 0.5rem or 0.75rem on each side.
- `thickness` is the line width in px, default 1.

## Title

`children` puts a title in a horizontal line; a vertical divider ignores it.

- `titleAlign`: `'start'`, `'center'` (default) or `'end'`. It is logical and
  mirrors with `dir`.
- `titleOffset` is the length of the line between the near edge and the title
  with `'start'` or `'end'`. A number counts steps of 0.25rem and a string is
  a CSS length. The default is 5% of the width; `0` puts the title at the
  edge.
- `plain` shows the title in body text size and weight.

## Accessibility

A horizontal divider without a title is an `<hr>`, and a vertical one has
`role="separator"` with `aria-orientation="vertical"`. A titled divider has no
separator role, so screen readers read the title as text; its lines are
hidden from them. The title is not a heading: use a heading element as
`children` when it starts a section.

## CSS hooks

`className` and `style` reach the root, `classNames` and `styles` the `line`
and `title` of a titled divider; the hooks are `.salmon-divider`
(`data-orientation`, `data-variant`, `data-size`, `data-title-align`,
`data-plain`), `.salmon-divider-line` and `.salmon-divider-title`.

API reference: [`@salmonui/layout/divider`](/docs/reference/layout/divider).
