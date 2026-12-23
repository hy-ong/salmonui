---
title: QRCode
description: A zero-dependency QR Code encoder and SVG or canvas component with automatic modes and versions 1 to 40, the four error correction levels, mask selection, GS1 element strings and a logo in a cleared center.
category: Barcodes
order: 20
demos: [qr-code-basic, qr-code-status]
---

```tsx
import { QRCode } from '@salmonui/charts/barcode';
import '@salmonui/charts/barcode/styles.css';

<QRCode value="https://salmonui.dev" errorCorrection="q" />;
```

`import { QRCode } from '@salmonui/charts/barcode'` imports only the QR
encoder, not the 1D or Data Matrix code.

## Encoding

- `mode`: `'auto'` (default) picks numeric, alphanumeric or byte (UTF-8),
  whichever encodes the whole value; or force one.
- `version`: `'auto'` (default, the smallest of 1 to 40 that fits) or a fixed
  version; a value that does not fit renders the invalid state.
- `errorCorrection: 'l' | 'm' | 'q' | 'h'` (default `'m'`), Reed-Solomon over
  GF(256) with the ISO block structure; the mask with the lowest ISO penalty
  is chosen unless `mask` forces one. A version 40 symbol encodes in a few
  milliseconds.
- `gs1`: the value is a GS1 element string (`(01)…(10)…`), encoded with FNC1
  in first position.

## Logo

`logo` (any React content) or `logoSrc` (an image URL) is centered over a
cleared area of about 22 % of the symbol width; `logo` wins when both are
given. `logoSize` sets the area in px of the drawn symbol, up to 30 % of its
width (a larger value is reduced, with a warning in development).

A logo raises the default error correction to `'h'` so the covered modules
are recoverable. An explicit `errorCorrection` still wins.
`boostErrorCorrection={false}` turns the automatic raise off.
`boostErrorCorrection={true}` also raises the level as far as the symbol
version allows without growing, for example from the default `'m'`.

## Status

`status` is `'active'`, `'loading'`, `'expired'` or `'scanned'`. All but
`'active'` cover the symbol with a layer (`role="status"`) so it cannot be
scanned. An expired code shows a refresh button when `onRefresh` is given.
`renderStatus({ status, localeText, onRefresh, defaultContent })` replaces
the content of the layer. The texts are `qrLoading`, `qrExpired`, `qrRefresh`
and `qrScanned` of `localeText`.

The layer is only on screen: the `ref` API still exports the symbol.

## Border

`bordered` (default false) adds a border and padding around the symbol.

With `status` or `bordered` the root is a `<div>` around the `<svg>`:
`className` and `style` go to the `<div>`, other SVG attributes stay on the
`<svg>`. Without them the root is the `<svg>`.

## Canvas

`renderer="canvas"` draws the symbol on a `<canvas>` at the pixel density of
the screen, for example so that people can save it as an image from the
context menu. The root is then a `<div role="img">`. The image of `logoSrc` is
drawn on the canvas once it has loaded, so the saved image has it; an image of
another origin needs CORS, and without it stays an element over the canvas, as
a `logo` node always does. The server renders the empty canvas in its final
size. Default `'svg'`.

## Download

Download the symbol through the `ref`, the same with both renderers: `export({ format })` with `'png'`, `'jpeg'` or `'svg'`, or
`toBlob(format)`.

A `logoSrc` that is not a `data:` URL is fetched and inlined for `export`,
`toBlob` and `toDataURL`, so its server must allow the request (CORS); the
call rejects when it fails. `toSVGString()` keeps the URL. Images inside a
`logo` node are not inlined, so use `logoSrc` for a logo that must be in PNG
or JPEG files.

## Shared options

`moduleSize` (default 4 px) or `width` (width and height, the symbol is
square), `quietZone`, `text` (a caption under the symbol, off by default),
`color`, `background`, `label`, `invalidLabel`, `localeText`, `locale`,
`onInvalid` and the `ref` API (`QRCodeApi`, the same as `BarcodeApi`) work as on
[Barcode](/docs/data-visualization/barcode). The symbol is one
`<svg role="img">` named by `label` (default the value) and renders its final
markup on the server.

All props and types are in the
[API reference](/docs/reference/charts/barcode).
