---
title: Slider
description: Sliders with one or more thumbs from @salmonui/inputs/slider on visually hidden native range inputs, with marks, ticks, value labels, limits, discrete values, vertical orientation, RTL mirroring and zero React renders while dragging.
category: Components
order: 42
demos: [slider-basics, slider-limits, inputs-performance, field-forms]
---

`Slider` picks a single value, a range or any number of values. Every thumb is a visually hidden native `<input type="range">`
positioned on its visual thumb: keyboard focus, `aria-valuetext`, form
submission and screen reader output come from the native input; the track,
fill and thumbs are CSS placed by two percentages.

```tsx
import { Slider } from '@salmonui/inputs/slider';
import '@salmonui/inputs/slider/styles.css';

<Slider name="volume" label="Volume" defaultValue={40} />
<Slider name="price" label="Price" defaultValue={[20, 80]} step={5} minStepsBetweenThumbs={2} />
```

<!-- demo: slider-basics -->

## Value

- `value` / `defaultValue` / `onValueChange(value, details)`:
  controlled with `value`, uncontrolled with `defaultValue`.
  A number gives one thumb; a `[start, end]` tuple gives a range with two
  thumbs, and a longer ascending array one thumb per value. The default is
  `min`.
- `min` (default 0), `max` (default 100) and `step` (default 1) bound and
  snap every value; PageUp / PageDown move by `pageStep` (default
  a tenth of the range rounded to `step`).
- The track is filled from `min` to the thumb, or between the first and last
  thumb; `fill={false}` draws no fill.
- `values` is a list of entries; the
  value is an entry (`'M'`), the native input holds its index and a hidden
  input submits the entry.
- `details` is `{ source, reason, thumb }`: `source` `'pointer'`,
  `'touch'`, `'keyboard'` or `'api'`; `reason` `'drag'`, `'keyboard'`,
  `'input'` (a native input event, e.g. an assistive technology increment),
  `'add'`, `'remove'` or `'reset'`; `thumb` is the index of the thumb.

## Change and commit

`onValueChange` fires while the value changes, at most once per animation
frame during a drag; `onValueCommit` fires once when the drag ends
(pointerup) or the key is released.

An uncontrolled slider does not re-render while dragging: pointer moves are
coalesced to one frame, which writes `--salmon-slider-start` /
`--salmon-slider-end` on the root and the native input's `value` and
`aria-valuetext`; the component renders once, on pointerup (`tests/browser/inputs-pointer.spec.ts`: zero React commits counted by a
`Profiler` during a drag, and a median move frame well under 1 ms). A
controlled slider renders what its owner passes back, so the owner can clamp
or veto a value.

<!-- demo: inputs-performance -->

## Ranges

Thumbs never cross; `minStepsBetweenThumbs` keeps them that many steps
apart. A press on the track moves the nearer thumb; when both
thumbs sit on one spot the first move's direction picks the thumb. The
inputs are named by the label plus `localeText.start` / `localeText.end`
("Price Minimum", "Price Maximum").

With three or more thumbs the names are numbered by `localeText.thumb`
("Value 1"). `limits` bounds the first and the last thumb.

`draggableRange` moves all thumbs together when the fill between them is
dragged. `editable` lets the user change the number of thumbs of an array
value, between `minThumbs` (default 1) and `maxThumbs`: a press on the empty
track adds one, and dragging one 100 px off the track removes it. Delete or
Backspace removes the focused thumb and Insert adds one halfway to its
neighbor.

```tsx
const [stops, setStops] = useState<readonly number[]>([10, 40, 80]);
<Slider label="Breakpoints" value={stops} onValueChange={setStops} editable maxThumbs={5} />
```

## Marks

`marks` are stops at any value, numbers or `{ value, label, className,
style }`: each draws a dot, and its label below the track selects the value
when pressed. They add to the stops of `step`; with `step={null}` they are
the only ones, and an arrow key moves to the next mark. `dots` also draws a
dot at every step; above 200 steps they are thin lines drawn as one element
instead of a dot each. Marks do not apply to `values`.

```tsx
<Slider label="Temperature" step={null} defaultValue={26} marks={[0, { value: 26, label: '26°C' }, 100]} />
```

## Ticks

`ticks: { placement, majorStep, minorStep, showMinor, formatOptions }`
 renders tick marks as markup at percentage positions, so the
server output is final and nothing is measured. `placement` is `'before'`,
`'after'` (default), `'both'` or `'none'`; `majorStep` defaults to 10 (1 with
`values`), `minorStep` to 1. Major ticks are labelled with the formatted
value; `renderTick({ value, label, major, percent })` replaces the content
of every tick. Ticks are decorative (`aria-hidden`); the value text
comes from `aria-valuetext`.

## Value label

A bubble over each thumb shows its value on hover, while dragging and on
keyboard focus. `valueLabel: { show, placement, formatOptions, format }`
changes it: `show` is `'focus'` (default), `'hover'` (hover and dragging
only), `'always'` or `'never'`; `placement` is `'before'`
(above, or the inline start of a vertical slider) or `'after'`.
`format(value)` returns the bubble text. The bubble is CSS only and `aria-hidden`; the part class is
`classNames.valueLabel`.

## Limits

`limits: { minStart, maxStart, minEnd, maxEnd, startFixed, endFixed }`
 bounds the start thumb (the only thumb of a single slider) and the
end thumb inside `min..max`; a fixed thumb ignores keys and the pointer, and
a press on the track moves the other thumb.

<!-- demo: slider-limits -->

## Orientation and RTL

`orientation: 'vertical'` grows upward; set its length with the
`--salmon-slider-length` custom property (default 10rem). Horizontal sliders
mirror in right-to-left content: the fill and thumbs use logical insets, a
press on the left edge selects the high end, and ArrowRight decreases;
vertical sliders never mirror. `reverse` puts `min` at the end and `max` at
the start (`min` at the top of a vertical slider); the arrow keys follow.

## Form submission

`name` is submitted by each native input: a range submits `name`
twice (`price=20&price=60`), as a multiple-value field. With `values` the
entry is submitted. An uncontrolled slider restores `defaultValue` on the
owning form's `reset`; a controlled one is left to its parent (no
`onValueChange` fires). `form` and `disabled` are forwarded.

<!-- demo: field-forms -->

## Keyboard

| Key | Action |
| --- | --- |
| Tab / Shift+Tab | Moves between thumbs (one tab stop each) |
| Arrow Right / Arrow Up | Increases by `step` (in RTL, Arrow Left increases a horizontal slider) |
| Arrow Left / Arrow Down | Decreases by `step` (in RTL, Arrow Right decreases a horizontal slider) |
| Page Up / Page Down | Increases / decreases by `pageStep` |
| Delete / Backspace, Insert | Removes the thumb, adds one (`editable`) |
| Home / End | Sets the thumb to its lowest / highest allowed value |

These are the APG Slider and Multi-Thumb Slider keys. Screen
readers hear the native slider role with `aria-valuetext` formatted by
`formatOptions` and `locale` (default `'en-US'`; "$20"), the orientation, and
`aria-readonly` with `readOnly`. A slider takes no `aria-required`, so with
a `required` rule each thumb is described by the required message
(`localeText.validationRequired`), left out while the error already shows
it. Try it in the
[keyboard demo](/demos/inputs/inputs-keyboard).

## SSR

Positions, ticks and value labels are markup and CSS percentages, so the
server output is final and nothing is measured; the native range inputs
work and submit before hydration.

## Design notes

- no ticks-rendered event: a "rendered" lifecycle event has no
  React meaning. Move post-render tick code into `renderTick` or an effect.
- no built-in increase / decrease buttons: they are a composition
  the application can place anywhere. Place two `Button`s that step a
  controlled `value`; keyboard steps stay built in.
- no per-range color option: per-range colors are a theme input outside the
  five color seeds. Style the track with `classNames.track` /
  `classNames.range` and the `--salmon-slider-start` /
  `--salmon-slider-end` custom properties (for example a gradient).
- no reposition method: positions are CSS percentages, so nothing
  needs re-measuring on resize.

## API

| Prop | Type | Default |
| --- | --- | --- |
| `value`, `defaultValue` | `number \| string \| readonly [a, b] \| readonly (number \| string)[]` | `min` |
| `onValueChange`, `onValueCommit` | `(value, { source, reason, thumb }) => void` | |
| `min`, `max`, `step` | `number`; `step` also `null` (only `marks`) | `0`, `100`, `1` |
| `marks` | `readonly (number \| { value, label, className, style })[]` | |
| `dots`, `reverse`, `draggableRange` | `boolean` | `false` |
| `editable`, `minThumbs`, `maxThumbs` | `boolean`, `number`, `number` | `false`, `1`, no limit |
| `pageStep` | `number` | a tenth of the range |
| `values` | `readonly (string \| number)[]` | |
| `minStepsBetweenThumbs` | `number` | `0` |
| `fill` | `boolean` | `true` |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `ticks` | `{ placement, majorStep, minorStep, showMinor, formatOptions }` | no ticks |
| `renderTick` | `({ value, label, major, percent }) => ReactNode` | major labels |
| `valueLabel` | `{ show, placement, formatOptions, format }` | `show: 'focus'` |
| `formatOptions` | `Intl.NumberFormatOptions` | |
| `locale` | `string` | `'en-US'` |
| `limits` | `{ minStart, maxStart, minEnd, maxEnd, startFixed, endFixed }` | |
| `name`, `form` | `string` | not submitted |
| `disabled`, `readOnly` | `boolean` | `false` |
| `label`, `description`, `errorMessage`, `invalid`, `validation` | see [Field](/docs/inputs/field) | |
| `localeText` | `{ start, end, thumb, validation* }` | `'Minimum'`, `'Maximum'`, `'Value {0}'` |
| `size` | `'sm' \| 'md' \| 'lg'` (thumb 14, 18, 22 px) | `'md'` |
| `dir`, `id`, `className`, `style` | root passthrough | |
| `classNames` | `{ label, control, track, range, thumb, valueLabel, ticks, tick, mark, description, error }` | |
| `ref` | `HTMLDivElement` (the root) | |

Full signatures: [`@salmonui/inputs/slider` API reference](/docs/reference/inputs/slider).
