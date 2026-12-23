---
title: Badge
description: A server-component label for statuses and counts that also overlays a count or dot on any element, with logical placement, a locale-aware max, a hidden label for assistive technology and a card ribbon.
category: Components
order: 20
demos: [badge-basic, badge-status]
---

```tsx
import { Badge } from '@salmonui/notifications/badge';
import '@salmonui/notifications/badge/styles.css';

<Badge tone="success">Paid</Badge>;
<Badge content={unread} max={99} label={`${unread} unread`}>
  <Button>Inbox</Button>
</Badge>;
```

`Badge` renders in Server Components: the entry has no `"use client"` directive
and no hooks. A small client island reads the default size of a
`ConfigProvider`. It has two modes, chosen by its props:

- **Inline** (no `content`, no `dot`): `children` is the badge text, rendered
  in a `<span class="salmon-badge">`. Use it inside any content: a table cell,
  a list item, a button label.
- **Overlay** (`content` or `dot` given): `children` is the host element and
  the badge sits on one of its corners. The host wrapper
  (`.salmon-badge-host`) is `display: inline-grid`, so it adds no layout
  around the host.

## Tones, variants and shapes

- `tone`: `'neutral'` (default), `'primary'`, `'info'`, `'success'`,
  `'warning'`, `'danger'`. The five non-neutral tones are the theme
  seeds. There are no `secondary`, `light` or `dark` tones, because they are
  not semantic colors: use `tone="neutral"` with `variant="outline"`,
  `"soft"` or `"solid"`.
- `variant`: `'soft'` (default inline), `'solid'` (default in overlay mode),
  `'outline'`, and `'dot'` for an inline status (see
  [Status dots](#status-dots)).
- `shape`: `'rounded'` (default inline), `'pill'` (default in overlay mode),
  `'circle'` for a single character or digit.
- `size`: `'md'` (default, 20px high) or `'sm'` (16px high, 10px text; an
  overlay dot shrinks from 10px to 6px). It does not change the text of a
  status dot. The size of a `ConfigProvider` is the default; its `'lg'` shows
  as `'md'`.
- `color`: any CSS color, winning over the color of `tone`, in every variant
  and on overlay dots. Solid fills get black or white text by the lightness of
  the color; soft fills are a 14% tint with the primary text color.

A tag in regular weight (a channel or category label rather than a count)
sets the `--salmon-badge-font-weight` custom property, read by every
variant: `style={{ '--salmon-badge-font-weight': 400 }}` or a class that
sets it. Unset, badges keep the semibold default.

Every choice is a `data-*` styling hook on `.salmon-badge` (`data-tone`,
`data-variant`, `data-shape`, `data-size`, `data-color`, `data-dot`,
`data-processing`). To keep the subpath small a hook is
written only when its prop is set; the stylesheet applies the defaults when it
is absent. `className`, `style`, `ref` and every other DOM prop go to the root:
the badge inline, the host wrapper in overlay mode.

<!-- demo: badge-basic -->

## Status dots

`variant="dot"` turns an inline badge into a status label: a 6px dot in
the tone color before plain text, the look of an order status in a table
cell.

```tsx
<Badge variant="dot" tone="success">Shipped</Badge>
<Badge variant="dot" tone="danger">Payment failed</Badge>
```

- The dot is decorative: it is an empty `::before` pseudo-element, which
  assistive technology skips, so the text alone carries the meaning. Never
  rely on the color alone; write the status as text.
- The text inherits the color, font and size of its surroundings (no chip
  background, border or padding), so it lines up with the other cells.
- `tone` picks the dot color from the theme (`neutral` is the secondary
  text color); dark mode follows the theme variables, and in forced-colors
  mode the dot is `CanvasText`.
- The dot sits at the inline start and moves to the right under
  `dir="rtl"`. `shape` does not apply. `variant="dot"` is inline only; an
  overlay dot on a host is the `dot` prop below.

<!-- demo: badge-status -->

## Counts and dots

`content` is the count or a short text. A number renders with locale digits
(`locale`, default `'en-US'` so server and client agree) and, above `max`, as
`` `${max}+` ``. `max` defaults to `99`, so `content={120}` shows `99+`;
`max={Infinity}` removes the cap. `content` of `0`, `null`, `undefined`,
`false` or `''` hides the badge; `showZero` shows the `0`. The text `'0'` is
text and shows.

`dot` renders a small dot without text. Name it with `label`:

```tsx
<Badge dot label="Online" tone="success" overlap="circular" placement="bottomEnd">
  <Avatar name="Ada Lovelace" />
</Badge>
```

Without `label`, a string `title` is used as the visually hidden text. With
neither, the dot is decorative (`aria-hidden`): the name of the host element
has to carry the meaning itself, for example
`<Button aria-label="Inbox, new messages">`.

`processing` pulses a ring around an overlay dot, or around the dot of
`variant="dot"`. It is CSS only and is off under `prefers-reduced-motion:
reduce` and in forced-colors mode.

Without `children` an overlay badge stands on its own, in the flow of the
text, for example `<Badge content={5} />`.

## Placement and overlap

`placement` is logical: `'topEnd'` (default), `'topStart'`, `'bottomEnd'`,
`'bottomStart'`. The badge is centered on that corner of the host
with logical insets, so in a `dir="rtl"` container `'topEnd'` is the top-left
corner. `overlap="circular"` pulls the badge 14% inward so it sits on the edge
of a round host such as an avatar; the default `'rectangular'` uses the box
corner.

`offset={[inline, block]}` moves the badge by pixels from there: positive
values go towards the inline end (mirrored under `dir="rtl"`) and down.

## Ribbons

`BadgeRibbon` hangs a ribbon across a top corner of its `children`, such as a
card. It is a named export, server-safe like `Badge`, and uses the same
stylesheet.

```tsx
import { BadgeRibbon } from '@salmonui/notifications/badge';

<BadgeRibbon text="New" tone="success" placement="start">
  <Card>…</Card>
</BadgeRibbon>;
```

`text` is the ribbon text, `tone` defaults to `'primary'`, `color` works as on
`Badge`, and `placement` is `'end'` (default) or `'start'`, mirrored under
`dir="rtl"`. The ribbon sits 8px below the top edge and reaches 8px outside
the host, so leave that room beside it. `className`, `style`, `ref` and every
other DOM prop go to the host (`.salmon-badge-ribbon-host`).

## Links

`render` renders the inline badge as another element, following the
`render` prop convention of the other components: it receives every computed
prop (class, `data-*` hooks, `style`, `ref`, `children`) and returns the
element, which must spread them.

```tsx
<Badge tone="info" render={(props) => <a {...props} href="/changelog" />}>New</Badge>
```

## Accessibility

- An inline badge is text and is read in place.
- An overlay count is read as its text by default. `label` replaces it for
  assistive technology: the visible count becomes `aria-hidden` and the label
  renders in a visually hidden span (`.salmon-visually-hidden`), for example
  `label="5 unread messages"`.
- `invisible` hides the badge and its label; the host does not move, because
  the overlay is absolutely positioned.
- In forced-colors mode the badge keeps a system-color border.

API reference: [`@salmonui/notifications/badge`](/docs/reference/notifications/badge).
