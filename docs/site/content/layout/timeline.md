---
title: Timeline
description: A server-component ordered list of events with opposite content, custom markers, tones and colors, loading and disabled items, vertical or horizontal orientation, four alignments and reverse order.
category: Display
order: 20
demos: [timeline]
---

`Timeline` is an `<ol>` of events. It has list semantics (no APG pattern)
and no client code, so it renders in React Server Components. It lives in
`@salmonui/layout/timeline` with its own stylesheet.

```tsx
import { Timeline } from '@salmonui/layout/timeline';
import '@salmonui/layout/timeline/styles.css';

<Timeline
  aria-label="Order status"
  items={[
    { content: 'Ordered', opposite: '09:00', tone: 'primary' },
    { content: 'Shipped', opposite: '12:00', marker: <TruckIcon /> },
    { content: 'Delivered', disabled: true },
  ]}
/>;
```

<!-- demo: timeline -->

## Items

`items` (an array of `{ content, opposite, marker, tone, color, loading,
placement, disabled, className, key }`) and `Timeline.Item` children
(`children`, `opposite`, `marker`, `tone`, `color`, `loading`, `placement`,
`disabled`, `className`) produce the same markup:

- `opposite` is the content on the other side of the line.
- `marker` replaces the default dot; `tone` colors
  the dot from the theme seeds.
- `color` is any CSS color for the dot and marker, over `tone`.
- `loading` marks an item in progress: a spinner replaces the dot (a custom
  `marker` stays), the item is `aria-busy` and the line after it is dashed.
- `placement` (`'start'` or `'end'`) puts this item's content on that side of
  the line, whatever `align` says. With it, a vertical timeline gives both
  sides the same width. It has no effect when horizontal.
- `disabled` mutes the item and sets `aria-disabled`.
- `renderItem(item, { index, first, last })` renders each `items` entry.
  Per-item logic belongs in `renderItem` or children; there is no
  before-render event.

## Pending

`pending` adds one more loading item at the end with that content;
`pending={true}` shows the spinner alone, and `false`, `null` or `undefined`
add nothing. The line leading to it is dashed. With `reverse` it comes first.
`pendingMarker` replaces its spinner.

```tsx
<Timeline
  items={[{ content: 'Ordered' }, { content: 'Packed' }]}
  pending="Waiting for the carrier"
/>
```

## Layout

- `orientation`: `'vertical'` (default) or `'horizontal'` (scrolls inline on
  narrow screens).
- `align`: `'end'` (default, content at the inline end of the line),
  `'start'`, `'alternate'`, `'alternateReverse'`.
  Alignment is logical and mirrors with `dir`.
- `oppositeSize` sets the width of the `opposite` column of a vertical
  timeline (a number is px); by default it is as wide as its widest content.
  When both sides have equal width (the alternate alignments, or an item with
  `placement`), it limits the width of the opposite content instead.
- `variant`: `'filled'` (default) or `'outlined'` (hollow dots).
- `reverse` reverses the DOM order, so screen readers read the items in the
  order they are shown.

`className` and `style` reach the `<ol>`; the hooks are `.salmon-timeline`
(`data-orientation`, `data-align`, `data-variant`), `.salmon-timeline-item`
(`data-tone`, `data-placement`, `data-color`),
`.salmon-timeline-opposite`, `.salmon-timeline-marker`,
`.salmon-timeline-dot`, `.salmon-timeline-spinner` and
`.salmon-timeline-content`. There is nothing to
persist, and React owns the lifecycle, so there are no lifecycle
events.

API reference: [`@salmonui/layout/timeline`](/docs/reference/layout/timeline).
