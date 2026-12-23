---
title: Anchor
description: In-page navigation that marks the section being read - nested or horizontal links, a scroll container, offsets, history control and smooth scrolling.
category: Anchor
order: 125
demos: [anchor, anchor-horizontal]
---

```tsx
import { Anchor } from '@salmonui/navigation/anchor';
import '@salmonui/navigation/anchor/styles.css';

<Anchor
  aria-label="On this page"
  offsetTop={64}
  items={[
    { href: '#install', label: 'Install' },
    { href: '#usage', label: 'Usage', items: [{ href: '#options', label: 'Options' }] },
  ]}
/>;
```

`Anchor` is a `<nav>` of ordinary links. The link of the section being read has
`aria-current="location"`. Name it with `aria-label`. The server renders every
link; the current one is known after mount.

<!-- demo: anchor -->

## Items

Each item has an `href` and a `label`. `#id` points at an element of the page;
any other URL is a normal link and never the current one. `items` nests
sections, `target` opens the link elsewhere, `targetOffset` and `history` replace
the props of the Anchor for one link, and `className` reaches the `<a>`.

The links can also be written as `Anchor.Link` elements, nested for sub-sections,
with the fields of an item as props:

```tsx
<Anchor aria-label="On this page">
  <Anchor.Link href="#install" label="Install" />
  <Anchor.Link href="#usage" label="Usage">
    <Anchor.Link href="#options" label="Options" />
  </Anchor.Link>
</Anchor>
```

`items` wins over the children. `Anchor.Link` renders nothing itself, so place it
directly in `Anchor`, in another `Anchor.Link`, or in a fragment or array: a
component of your own that returns one is not read. In a server component use
the named export `AnchorLink`.

## Horizontal

`orientation="horizontal"` puts the top-level items in one row that scrolls when
it is too narrow and keeps the current link visible. Nested items are not shown.

<!-- demo: anchor-horizontal -->

## Position and offsets

- `sticky` (default) keeps the Anchor in view with `position: sticky`,
  `offsetTop` px from the top edge. It stays within its parent element.
  `sticky={false}` lets it scroll away.
- `targetOffset` is the space above a section scrolled to, for a fixed header.
  It defaults to `offsetTop`.
- `bounds` (default 5) makes a section current that many px before it reaches
  `targetOffset`.
- `scrollContainer` is the ref of the scrolling element, or a function that
  returns it. The default is the window.
- `indicator={false}` removes the line beside the current link.

## Current link

The current section is the last one whose top has passed the offset; above the
first one there is none. `onActiveChange(href)` reports each change, with `null`
for none. `getActiveHref(href)` chooses the marked link from the one the scroll
position gives; keep it a pure function:

```tsx
<Anchor items={items} getActiveHref={(href) => href ?? '#install'} />
```

## Pressing a link

A press scrolls to the section, smoothly unless the user prefers reduced motion,
and moves the focus there. `history` is `'push'` (default), `'replace'` or
`'none'` and decides what the press does to the address bar.

`onItemClick(event)` runs first, with `item`, `href` and `source`.
`event.preventDefault()` cancels the scroll and the navigation. A press with a
modifier key, a link with a `target` and a link whose section is missing are left
to the browser.

`className`, `style` and other attributes reach the `<nav>`; the hooks are
`.salmon-anchor` (`data-orientation`, `data-sticky`, `data-indicator`),
`.salmon-anchor-list`, `.salmon-anchor-item` and `.salmon-anchor-link`.

API reference: [`@salmonui/navigation/anchor`](/docs/reference/navigation/anchor).
