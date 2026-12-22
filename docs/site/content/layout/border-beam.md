---
title: BorderBeam
description: A server-component decorative light that runs along a container's border, with multiple beams, gradients, and configurable speed, length and width.
category: Display
order: 60
demos: [border-beam]
---

`BorderBeam` draws attention to a container with a light that travels along
its border. It is decoration only: it does not replace focus rings,
validation borders or status messages. It has no client code, so it renders
in React Server Components. It lives in `@salmonui/layout/border-beam` with
its own stylesheet.

```tsx
import { BorderBeam } from '@salmonui/layout/border-beam';
import '@salmonui/layout/border-beam/styles.css';

<BorderBeam>
  <Card>…</Card>
</BorderBeam>;
```

<!-- demo: border-beam -->

## Wrapping or overlaying

With `children`, the root is a positioned `<div>` around them. Its corners
follow `radius`: `'sm'`, `'md'`, `'lg'` (default), `'full'` or `'inherit'`.
Choose the one that matches the content.

Without `children`, the root is an `aria-hidden` overlay. Put it inside a
container that has `position: relative`, and it follows that container's
corners. The overlay sits inside the container's own border; set `outset` to
the border width to run on top of it.

```tsx
<div style={{ position: 'relative' }}>
  Content
  <BorderBeam />
</div>
```

## Beams

- `color` is a CSS color or an array of `{ color, percent }` stops, with
  `percent` from 0 to 100. The end of the light always fades out. The default
  is the primary color.
- `count` adds evenly spaced beams.
- `items` sets `color`, `lineWidth`, `outset` and `size` for each beam. Its
  length is the number of beams, it wins over `count`, and omitted settings
  inherit the props.
- `duration` is the seconds per loop (default 6).
- `size` is the length of the light (default 100), `lineWidth` its width
  (default 1) and `outset` its distance outside the edge (default 0). Numbers
  are pixels; strings are CSS lengths with a unit. Keep `size` well below twice
  the shorter side of the container, or the light can reach two edges at once.

The beam is hidden when the user prefers reduced motion and in forced-colors
mode.

`className`, `style` and other attributes reach the root; the hooks are
`.salmon-border-beam` (`data-radius`, `data-overlay`),
`.salmon-border-beam-layer` and `.salmon-border-beam-light`.

API reference: [`@salmonui/layout/border-beam`](/docs/reference/layout/border-beam).
