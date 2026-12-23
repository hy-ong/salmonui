---
title: Image
description: An image with a loading placeholder, a fallback and a full-screen preview with zoom, drag, rotation and flips, alone or as a group.
category: Display
order: 40
demos: [image, image-preview-group]
---

`Image` is an `<img>` with a placeholder while it loads, a fallback when it
fails, and a full-screen preview. It lives in `@salmonui/layout/image` with
its own stylesheet; the preview is a separate chunk, loaded when the
thumbnail is hovered, focused or opened.

```tsx
import { Image } from '@salmonui/layout/image';
import '@salmonui/layout/image/styles.css';

<Image src="/harbor-small.jpg" alt="Harbor" width={240} height={160} placeholder preview={{ src: '/harbor.jpg' }} />;
```

<!-- demo: image -->

## Loading and failure

- `width`, `height`: size of the frame, px as a number or a CSS length. With
  both, the image covers the frame without distortion.
- `placeholder`: shown behind the image while it loads; `true` is a shimmer,
  `{ progress: 40 }` a bar with that percentage (your code knows how far it
  is; `src` may come later), anything else your own content.
- `fallbackSrc`: another image, loaded when `src` fails.
- `fallback`: content shown when nothing could be loaded. By default an icon
  with the `alt` text.

`className` and `style` reach the frame (`.salmon-image`, with
`data-status`), every other attribute and `ref` the `<img>`. `classNames` and
`styles` take `image`, `placeholder`, `progress`, `fallback` and `cover`.

## Preview

`preview={false}` turns the preview off. An object sets its options:

- `src`: another, usually larger image.
- `open`, `defaultOpen`, `onOpenChange`.
- `cover`: content of the label over the thumbnail on hover and focus; `false`
  shows none.
- `minScale` (1), `maxScale` (50), `scaleStep` (0.5: one step is 1.5 times).
- `movable`, `wheel`, `dismissible` (a press beside the image closes): all
  true by default.
- `backdrop`: `'dim'` (default), `'blur'` or `'none'`.
- `closeIcon`, `renderToolbar(toolbar, info)`, `renderImage(image, info)`:
  wrap or replace the parts. `info` has the `image`, `current`, `total`, the
  `transform` and the `actions` (`zoomIn`, `rotateLeft`, `goTo`, `close`, ...).
  For `renderToolbar`, `info.icons` also has the built-in buttons
  (`zoomIn`, `rotateLeft`, `reset`, `close`, `previous`, ...) to arrange yourself.
- `classNames`, `styles`: `root`, `stage`, `image`, `fallback`, `button`
  (all buttons), `close`, `previous`, `next`, `footer`, `count` and `toolbar`.
- `onTransformChange(transform, action)`: after every completed change.

The preview is a modal `<dialog>` named after `alt`: the page behind is
inert, and focus returns to the thumbnail when it closes.

| Input | Action |
| --- | --- |
| Wheel, pinch, double click | Zoom at the pointer |
| Drag | Move an image larger than the screen |
| <kbd>+</kbd> <kbd>-</kbd> <kbd>0</kbd> | Zoom in, zoom out, reset |
| <kbd>R</kbd>, <kbd>Shift</kbd>+<kbd>R</kbd> | Rotate right, left |
| Arrow keys | Move the image; in a group, left and right change it (with <kbd>Shift</kbd> they move it) |
| <kbd>Escape</kbd> | Close |

## Groups

Images inside an `ImagePreviewGroup` (also `Image.PreviewGroup`) share one
preview with previous and next buttons and a counter, in document order.
`items` (URLs or `{ src, alt }`) sets the list instead, so one thumbnail can
open an album.

<!-- demo: image-preview-group -->

- `current`, `defaultCurrent`, `onCurrentChange`: the index shown.
- `preview`: the options above without `src` and `cover`, plus
  `renderCount(position, total)`. `onOpenChange(open, { current })` also gets
  the index. In a group, an image's own `preview` sets only `src`, `cover` or
  `false`.
- `fallbackSrc`: for every image of the group.

API reference: [`@salmonui/layout/image`](/docs/reference/layout/image).
