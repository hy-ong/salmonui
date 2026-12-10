---
title: Container
description: A server-component page wrapper that pads its content and caps its width, centered, so pages stay readable on ultrawide screens.
category: Containers
order: 5
demos: [container]
---

`Container` spaces a page: it pads its content on both axes and caps its
inline size, centered, at 1600px by default. Below the cap it fills its
parent; on ultrawide screens (2560, 3440, 3840px wide) the content stays
1600px wide in the middle instead of stretching. Layout inside it, a grid
or a flex row, is your own CSS. It is a plain `<div>` with no JavaScript,
so it renders in React Server Components. It lives in
`@salmonui/layout/container` with its own stylesheet.

The usual place is the main area of a `SidebarLayout`, which has no
padding of its own:

```tsx
import { Container } from '@salmonui/layout/container';
import { SidebarLayout, SidebarMain, SidebarPanel } from '@salmonui/navigation/sidebar-layout';
import '@salmonui/layout/container/styles.css';
import '@salmonui/navigation/sidebar-layout/styles.css';

export function Page() {
  return (
    <SidebarLayout>
      <SidebarPanel navigation aria-label="Sections">…</SidebarPanel>
      <SidebarMain>
        <Container>
          <h1>Orders</h1>
          <div className="orders-grid">…</div>
        </Container>
      </SidebarMain>
    </SidebarLayout>
  );
}
```

```css
.orders-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
  gap: var(--salmon-space-5);
}
```

<!-- demo: container -->

## Width

The cap is the `max-inline-size` of `.salmon-container`, which uses
`box-sizing: border-box`: **the cap includes the padding**, so at the
default 1600px the content is 1600px minus the inline padding.

- `maxWidth` sets another cap for one Container: a number of pixels or a
  CSS length (`maxWidth={1200}`, `maxWidth="72rem"`).
- `maxWidth="none"` turns the cap off, for pages that should use the full
  width, such as a wide Data Grid.
- To change the default everywhere, set the variable (on `:root` or on any
  ancestor): `--salmon-container-max-inline-size: 1280px`.

Below the cap the Container is as wide as its parent and its auto inline
margins are zero, so on ordinary screens it only adds padding.

## Padding

| Variable | Default |
| --- | --- |
| `--salmon-container-max-inline-size` | `1600px` |
| `--salmon-container-padding-block` | `var(--salmon-space-6)` (24px) |
| `--salmon-container-padding-inline` | `clamp(var(--salmon-space-5), 4cqi, var(--salmon-space-7))` (16px to 32px) |

The inline padding follows the width of the nearest size container
(`SidebarLayout` is one), or of the viewport when there is none: 16px up
to 400px wide, 32px from 800px up. Set a variable to a fixed length to
opt out. `className` and `style` work as on any `<div>`, and `ref`
reaches the element.

API reference: [`@salmonui/layout/container`](/docs/reference/layout/container).
