---
title: Skeleton
description: Placeholder text lines, circles and rectangles with the Data Grid's transform-only shimmer, rendered in Server Components and sized from the content they stand in for.
category: Components
order: 60
demos: [skeleton-card]
---

```tsx
import { Skeleton } from '@salmonui/notifications/skeleton';
import '@salmonui/notifications/skeleton/styles.css';

<div aria-busy="true">
  <Skeleton shape="circle" />
  <Skeleton lines={3} />
</div>;
```

`Skeleton` is a server component: no `"use client"` directive and no hooks,
so the placeholders are in the server HTML. `SkeletonAvatar`,
`SkeletonButton` and `SkeletonInput` read the default size in a small client
island.

<!-- demo: skeleton-card -->

## Shapes and sizes

- `shape`: `'text'` (default, one line of text height), `'circle'`
  (40 px) or `'rect'`. A square is a `rect` with equal
  `width` and `height`.
- `lines`: several text bars; the last one is shorter. Pass `width` as an
  array (`['100%', '80%', 120]`) to size each line.
- `round`: fully rounded title and text bars.
- `width` and `height` take a number of pixels or any CSS length (`'60%'`,
  `'4rem'`) and set the logical inline and block size.

## Composed layout

```tsx
<Skeleton avatar paragraph={{ rows: 4 }} />
<Skeleton title={{ width: 200 }} paragraph={{ width: ['100%', '70%'], rows: 2 }} />
```

Setting any of `avatar`, `title` or `paragraph` renders an avatar beside a
title bar and text rows. `title` and `paragraph` then default to `true` and
`avatar` to `false`.

- `avatar`: `true` or `{ shape: 'circle' | 'square', size: 'sm' | 'md' | 'lg' | number }`.
- `title`: `true`, `false` or `{ width }`. The default width is 38% without
  an avatar, 50% with one, and 100% without a paragraph.
- `paragraph`: `true`, `false` or `{ rows, width }`. The default is 3 rows
  with a title and no avatar, otherwise 2. A single `width` applies to the
  last row, an array to each row; without an avatar or without a title the
  last row is 61% wide.

While loading, this layout replaces `children`; `loading={false}` renders
them.

## Single blocks

```tsx
import { SkeletonAvatar, SkeletonButton, SkeletonImage, SkeletonInput, SkeletonNode } from '@salmonui/notifications/skeleton';
```

- `SkeletonAvatar`: `shape` (`'circle'`, `'square'`), `size`.
- `SkeletonButton`: `size`, `shape` (`'default'`, `'circle'`, `'round'`),
  `fullWidth`.
- `SkeletonInput`: `size`, `fullWidth`.
- `SkeletonImage`: a 96 px square with a picture outline.
- `SkeletonNode`: a block around your `children`, with `width` and `height`.

`size` is `'sm'`, `'md'` (default) or `'lg'`, the control heights of the
theme. Every block takes `animation`, `className`, `style` and `ref`.

## Animation

`animation` is `'wave'` (default), `'pulse'` or `false`. The wave is
the same compositor-only transform on a pseudo-element, and the same
`salmon-data-grid-shimmer` keyframes, as the Data Grid skeleton rows: one CSS
definition for both, with no layout or paint per frame. `'pulse'` is an
opacity animation and also serves as the fade effect: a separate
fade would look alike, and one fewer keyframes set keeps the stylesheet
small. In
right-to-left pages the wave runs toward the inline end. Every
animation stops under `prefers-reduced-motion` and in forced colors, where
the bars keep a visible outline.

## Loading content

```tsx
<Skeleton loading={!user}>
  <UserCard user={user ?? placeholderUser} />
</Skeleton>
```

`loading` defaults to `true`. With children,
the skeleton takes the size of the children, which stay hidden and `inert`
while loading; `loading={false}` renders the children alone.

## Accessibility

Skeletons are always `aria-hidden` and take no `label`: a label
on every skeleton would make a screen reader read the same text many times.
Instead the loading region carries `aria-busy="true"` and one status message (a
`Spinner` with `label`, or a `Message` with `live="polite"`).

## Class, style and lifecycle

`className` and `style` reach the root `<span>`, and other DOM props are
spread onto it; `ref` is that `<span>`. Direction comes from the inherited
`dir`. There is nothing to persist:
a skeleton has no state. There is no teardown method and no mount event:
render the skeleton while loading and remove it, or pass
`loading={false}`.

API reference: [`@salmonui/notifications/skeleton`](/docs/reference/notifications/skeleton).
