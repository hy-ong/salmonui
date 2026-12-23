---
title: Watermark
description: A repeated, rotated text or image watermark over a container and the dialogs and drawers opened inside it, restored when removed from the DOM.
category: Display
order: 50
demos: [watermark]
---

`Watermark` draws a repeated mark over its children. It lives in
`@salmonui/layout/watermark` with its own stylesheet.

```tsx
import { Watermark } from '@salmonui/layout/watermark';
import '@salmonui/layout/watermark/styles.css';

<Watermark content={['Confidential', { text: 'ada@example.com', font: { size: 12 } }]}>
  <Report />
</Watermark>;
```

The server renders only the container and the children; the watermark is
drawn after hydration. It deters casual copying and is not a security
measure: anyone with developer tools can get around it.

<!-- demo: watermark -->

## Content

- `content`: a string, a `{ text, font }` line, or an array of lines.
- `image`: an image URL, shown instead of `content`. If it cannot be
  loaded (or lacks CORS headers on another origin), `content` is shown.
  Use an image two or three times the drawn size for sharp output.
- `width`, `height`: the px size of one mark. Text is measured by default;
  an image is 120 by 64.
- `font`: `color`, `size` (px, 16), `weight`, `family`
  (`--salmon-font-sans`), `style` and `align` (`'start'`, `'center'`,
  `'end'`).

Without a `font.color`, text takes `--salmon-text-primary` at `opacity`
(0.15) and follows light and dark themes. `color` is any CSS color;
`var(--salmon-color-primary)` and `light-dark()` follow the theme too. Images
and colored text are drawn without the `opacity`.

The mark is drawn again when a web font finishes loading, the pixel ratio
changes (zoom, another screen) or the theme switches.

## Layout

- `rotate`: degrees, default -22.
- `gap`: the space between marks in steps of 0.25rem, one value or
  `[inline, block]`; default 25 (100px).
- `offset`: where the first mark starts, in the same steps; default half the
  gap.
- `zIndex`: default 9.

The container is `position: relative; overflow: hidden`. `className` and
`style` reach it; `classNames` and `styles` take `layer`, the element with the
mark. Its position, size and visibility cannot be changed.

## Dialogs and drawers

`Dialog`, `AlertDialog` and `Drawer` opened inside a `Watermark` are covered
too. Pass `inherit={false}` to leave them unmarked.

## Removal

If the watermark element is removed or edited, it is restored and `onRemove`
is called.

API reference: [`@salmonui/layout/watermark`](/docs/reference/layout/watermark).
