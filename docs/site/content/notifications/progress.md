---
title: Progress and Meter
description: Linear, circular, semicircle and dashboard progress indicators and meters drawn with CSS and one inline SVG, with statuses, colors and gradients, a value label, indeterminate, buffer, success part, segments and stripes, rendered in Server Components.
category: Components
order: 40
demos: [progress-linear, progress-circular]
---

```tsx
import { Meter, Progress } from '@salmonui/notifications/progress';
import '@salmonui/notifications/progress/styles.css';

<Progress aria-label="Upload" value={42} />;
<Progress aria-label="Sync" shape="circular" value={null} />;
<Meter aria-label="Disk usage" value={85} tone={(v) => (v > 80 ? 'danger' : 'success')} />;
```

`Progress` (`role="progressbar"`) and `Meter` (`role="meter"`) render in
Server Components. The value is written as inline custom
properties (`--salmon-progress-value`, `--salmon-progress-buffer`), so server
and client markup match and a value change is one style write: the owner's
render is the only React work.

<!-- demo: progress-linear -->

## Value and range

- `value`, `min` (default 0) and `max` (default 100); the value is clamped to
  the range.
- `value={null}` is indeterminate: `aria-valuenow` is omitted and the bar
  moves on the shared keyframes. Under `prefers-reduced-motion` the
  bar is a static partial fill.
- `buffer`: a lighter second layer on the same scale, for linear and circular
  shapes.

## Shapes

- `shape="linear"` (default): a track and a bar scaled with
  `transform: scaleX()` from the inline start, so right-to-left pages fill
  from the right.
- `shape="circular"` and `shape="semicircle"`: one inline SVG of `<circle>`
  elements drawn with `stroke-dasharray`, no chart engine.
  Other start and end angles, pointers and ranges belong to a
  [Gauge](/docs/data-visualization/gauge): the progress indicator
  stays one fixed SVG so it renders on the server with no chart code.
- `shape="dashboard"`: a ring with an opening. `gapAngle` is the opening in
  degrees (0 to 295, default 75) and `gapPlacement` is `'bottom'` (default),
  `'top'`, `'start'` or `'end'`; `start` and `end` follow `dir`.
- `size`: `'sm'`, `'md'` (default), `'lg'`, or a diameter in pixels for the
  round shapes; for `linear` the metric set picks the bar thickness. `thickness` sets the stroke or bar thickness in pixels for track,
  value and buffer together.
- `lineCap`: `'round'` (default), `'butt'` or `'square'`.
- `segments`: equal segments with a fixed gap, a CSS mask on the track or the
  SVG. The drawn fill (value, buffer and success part) covers whole segments:
  the filled count is rounded with `segmentRounding`, `Math.round` by default
  (`Math.floor` fills a segment only once it is complete). `aria-valuenow`, the
  label and the status keep the exact value. `segmentGap` sets the gap, in
  pixels for `linear` (default 3) and in degrees for the round shapes (default
  4, `semicircle` 3). Segmented round shapes have flat ends whatever `lineCap`
  says.
- `striped`: stripes on a linear bar.

<!-- demo: progress-circular -->

## Status

`status` (`Progress` only) is `'normal'`, `'active'`, `'success'` or
`'exception'`.

- `'success'` and `'exception'` set the color, and the default label becomes a
  check or a cross icon.
- `'active'` moves a sheen along a determinate linear bar.
- Without a `status`, a `Progress` turns `'success'` once `value` (or the
  `success` part, when given) reaches `max`. `status="normal"`, a `tone` or a
  `color` prevents that.

`success` (`Progress` only) is a completed part drawn over the value on the
same scale, in the success color: a number, or `{ value, color }`.

## Color

`tone` is `'primary'` (default), `'neutral'`, `'info'`, `'success'`,
`'warning'` or `'danger'`, or a function of the value, so the color
can change by range: `tone={(value) => (value > 90 ? 'danger' : 'primary')}`.
Tone colors come from the theme.

`color` wins over the color of `tone`:

- a CSS color string;
- a gradient along the filled part: `{ from, to }`, or percentage stops such as
  `{ '0%': 'red', '60%': 'orange', '100%': 'green' }`;
- with `segments`, an array with one color per segment (the last one repeats).

`trackColor` is the CSS color of the unfilled track. There is no pie fill: use
`shape="circular"` with a large `thickness`, or a
[pie chart](/docs/data-visualization/pie-chart).

## Labels and value text

- `label`: `Progress` shows the formatted percentage by default and `Meter`
  shows nothing. `label={false}` hides it, `label` (`true`) shows it, a node is
  shown as is, and a function receives
  `{ value, percent, valueText, successPercent }`. Round shapes center the
  label, so any node (an icon, a value and unit) can sit in the middle of the
  ring. Round shapes of 32 px and below show the label as a tooltip on hover.
- `labelPlacement` (linear): `'outside'` (default) puts the label after the
  bar, `'inside'` puts it on the filled part.
- `labelAlign` (linear): `'start'`, `'center'` or `'end'` (default); an outside
  `'center'` label sits below the bar.
- `valueLabel` sets `aria-valuetext`, as a string or a function of the same
  context. The default is the locale percent
  (`locale`, default `'en-US'`).
- Label font is set by the stylesheet: style `.salmon-progress-label` to change
  it.
- An accessible name is required by the props type: `aria-label` or
  `aria-labelledby`.

## Meter

`Meter` is for measured values within a known range (disk usage, a score):
`role="meter"`, the same shapes, CSS and props except `buffer`, `striped`,
`status`, `success` and indeterminate values.

## Events, class and style

`className`, `style` and every DOM prop, including `onClick` and the pointer
events (`onPointerDown`, …), reach the root element. `ref`
is the root `<div>`.

Not included, on purpose:

- Value-changed and completed events: the application sets
  `value`, so it already knows when the value changes or reaches `max`; run
  that code where you set the value.
- Animation settings (duration, delay, an animation-complete event): value changes use one CSS transition, off under
  `prefers-reduced-motion`. Per-instance timing would need JavaScript
  animation on the server-rendered component.
- A tooltip on larger shapes: wrap the progress in a
  [Tooltip](/docs/layout/tooltip) or show `label`.
- Persistence: there is no state to persist; the value is a prop.
- Load events and a teardown method: React's lifecycle replaces
  them; the component renders synchronously and has no load phase.

## SSR

`Progress` and `Meter` render in Server Components: the subpath has no
`"use client"` directive, they use no hooks, and the server HTML is final
(no measurement). Small client islands read the default size of a
`ConfigProvider`, which also sets the diameter of the round shapes.

API reference: [`@salmonui/notifications/progress`](/docs/reference/notifications/progress).
