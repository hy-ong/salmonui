---
title: Affix
description: Keeps content in view at the top or bottom edge of the window or a scroll container, with position sticky first and measuring only where sticky cannot work.
category: Containers
order: 40
demos: [affix]
---

`Affix` keeps a toolbar, a filter or a summary in view while the page or a
container scrolls. It is `position: sticky` wherever that works, so the
server HTML already behaves and scrolling renders nothing. It lives in
`@salmonui/layout/affix` with its own stylesheet.

```tsx
import { Affix } from '@salmonui/layout/affix';
import '@salmonui/layout/affix/styles.css';

<Affix offsetTop={16}>
  <Toolbar />
</Affix>;
```

<!-- demo: affix -->

## Edges

`offsetTop` is the distance in px from the top edge, `offsetBottom` from the
bottom edge. Without either, the content sticks to the top at 0. With both, it
sticks to whichever edge it would pass.

## Scroll container

`scrollContainer` takes the ref of a scrolling ancestor, or a function that
returns it. The default is the window. Sticky content rests inside the
container's padding.

```tsx
const panel = useRef<HTMLDivElement>(null);

<div ref={panel} style={{ height: 400, overflow: 'auto' }}>
  <Affix scrollContainer={panel} offsetTop={8}>…</Affix>
</div>;
```

## Strategy

- `'auto'` (default) uses sticky, and switches to fixed after mount where
  sticky cannot work: another scrolling ancestor lies between the Affix and its
  container, or the parent is no taller than the content.
- `'sticky'` never switches. The content stays within its parent and leaves with
  it.
- `'fixed'` measures on scroll and leaves the parent. The root keeps the
  content's place, so the page does not jump. An ancestor with a `transform`,
  `filter` or `contain` breaks `position: fixed`; use sticky there.

## State

`onAffixedChange(affixed)` runs when the content becomes affixed and when it
returns to its place. For styling, the root has `data-affixed="top"` or
`"bottom"` meanwhile:

```css
.toolbar-affix[data-affixed] {
  box-shadow: var(--salmon-shadow-md);
}
```

`className`, `style` and other attributes reach the root; the hooks are
`.salmon-affix` (`data-affixed`, `data-strategy`) and `.salmon-affix-content`.
Content is not affixed in print.

API reference: [`@salmonui/layout/affix`](/docs/reference/layout/affix).
