---
title: Spinner
description: A CSS-only loading indicator that renders in Server Components, announces an optional label once, and covers content or a positioned parent while it loads.
category: Components
order: 50
demos: [spinner-overlay]
---

```tsx
import { Spinner } from '@salmonui/notifications/spinner';
import '@salmonui/notifications/spinner/styles.css';

<Spinner label="Loading orders" />;
```

`Spinner` renders in React Server Components: the entry has no
`"use client"` directive and the spinner has no hooks. Its only client code
is two small islands that read the app-wide indicator and the default size. The ring is one CSS animation (the shared `salmon-spin` keyframes),
stopped under `prefers-reduced-motion`.

<!-- demo: spinner-overlay -->

## Label and accessibility

- With `label` the spinner is a `role="status"` element whose visually hidden
  text is the label. Render it when loading starts so the label is
  announced once.
- `showLabel` shows the label as text after the ring (below it in an
  overlay), for example `<Spinner label="Scanning…" showLabel />`. The
  visible text replaces the visually hidden one, so it is still the status
  content and is announced once.
- Without `label` the spinner is decorative (`aria-hidden="true"`). Put
  `aria-busy="true"` on the region that is loading and announce the state once
  elsewhere.

## Size, class and style

- `size`: `'sm'` (16 px), `'md'` (24 px, default), `'lg'` (32 px), or a number
  for a diameter in pixels.
- `className` and `style` reach the root; every other DOM prop (`id`,
  `data-*`, `aria-*`, handlers) is spread onto it. `ref` points at the root element.
- `indicator` replaces the built-in ring with any node, for example an inline
  SVG. The node is shown as is: it brings
  its own animation, if any, and should stop it under
  `prefers-reduced-motion`.

## Delay, progress and full screen

```tsx
<Spinner delay={300} label="Loading" />
<Spinner percent={progress} label="Uploading" />
<Spinner percent="auto" label="Importing" />
<Spinner fullscreen loading={saving} label="Saving" />
```

- `delay`: milliseconds before the spinner appears, so a quick load does not
  flash it. It is pure CSS. Covered children stay visible until then, but
  they are `inert` as soon as `loading` is true.
- `percent`: a still ring filled from 0 to 100 (values outside are clamped).
  `'auto'` approaches 95 over about 30 s; under `prefers-reduced-motion` it
  is a fixed arc. It takes precedence over `indicator`. With a `label`, a
  number makes the spinner a `progressbar` named by the label.
- `fullscreen`: covers the viewport with a scrim.

## Covering content

```tsx
// Covers its children while loading.
<Spinner loading={saving} label="Saving">
  <OrderForm />
</Spinner>

// Covers the nearest positioned ancestor.
<div style={{ position: 'relative' }} aria-busy={loading}>
  <Spinner overlay />
  …
</div>
```

- With `children`, the root is a wrapper `<div>` with `aria-busy` while
  `loading`. The children keep their size and layout, but they are hidden and
  `inert` (no focus, no pointer input), and the spinner is centered over them
  on a translucent scrim.
- `loading` defaults to `true`; toggle it to show and hide the spinner.
`loading={false}` renders the children alone; without children it
  renders nothing.
- `overlay` positions a standalone spinner over its nearest positioned
  ancestor.

## Design notes

There is one spinner design, colored by the theme:
Salmon UI has one visual language driven by the five theme
seeds, so a per-spinner design-system style would draw a ring that does not
match the rest of the interface; use `indicator` for a different shape.

To change the indicator of every spinner, set it on the provider from
`@salmonui/core/config`; `indicator` on a spinner takes precedence.

```tsx
import { ConfigProvider } from '@salmonui/core/config';

<ConfigProvider spinnerIndicator={<Logo />}>
  <App />
</ConfigProvider>;
```

API reference: [`@salmonui/notifications/spinner`](/docs/reference/notifications/spinner).
