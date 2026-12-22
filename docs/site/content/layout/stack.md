---
title: Stack
description: A server-component flex column or row with a gap, alignment and an item that takes the space left.
category: Containers
order: 6
demos: [stack]
---

`Stack` lays its children in a column (`direction="vertical"`, the
default) or a row (`direction="horizontal"`) with a gap between them. It
is a plain `<div class="salmon-stack">` with no JavaScript, so it renders
in React Server Components. It lives in `@salmonui/layout/stack` with its
own stylesheet; div attributes and `ref` go to the `<div>`.

```tsx
import { Stack } from '@salmonui/layout/stack';
import { Button } from '@salmonui/buttons/button';
import { TextField } from '@salmonui/inputs/text-field';
import '@salmonui/layout/stack/styles.css';

export function Form() {
  return (
    <Stack>
      <TextField label="Name" />
      <TextField label="Email" />
      <Stack direction="horizontal" justify="end">
        <Button variant="outline">Cancel</Button>
        <Button tone="primary">Save</Button>
      </Stack>
    </Stack>
  );
}
```

<!-- demo: stack -->

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `direction` | `'vertical'`, `'horizontal'` | `'vertical'` |
| `gap` | a number of spacing steps, or a CSS length | `4` (1rem); 12px inside a container (Card, Dialog, …); directly inside a `Container`, its gutter |
| `rowGap`, `columnGap` | the same as `gap`, for one axis | `gap` |
| `align` | `'start'`, `'center'`, `'end'`, `'stretch'`, `'baseline'` | `'stretch'` |
| `justify` | `'start'`, `'center'`, `'end'`, `'between'`, `'around'`, `'evenly'` | `'start'` |
| `wrap` | `boolean`, `'reverse'` | off |
| `separator` | content between every two children | none |
| `render` | a function that renders another root element | a `<div>` |
| `verticalBelow` | a number of pixels, or a CSS length | off |

## Gap

A number counts spacing steps of 0.25rem: `gap={2}` is 0.5rem (8px),
`gap={4}` is 1rem (16px, the default), `gap={6}` is 1.5rem (24px) and
`gap={8}` is 2rem. A string is a CSS length used as is: `gap="12px"`.

This numbering is **not** the theme's `--salmon-space-N` tokens, which are
0, 2, 4, 8, 12, 16, 24, 32 and 48px for N = 0 to 8. `gap={3}` is 12px,
but `--salmon-space-3` is 8px. To use a token, pass it as a string:
`gap="var(--salmon-space-5)"`.

The `--salmon-stack-gap` variable changes the default gap for a subtree.
A Stack directly inside a [`Container`](/docs/layout/container) defaults
to the Container's gutter (16px) instead of 1rem, so the page's
sections sit as far apart as they sit from the page edge. Inside a
container that pads its content (a Card body, a Dialog or Drawer body, a
Popover, a TabPanel, an Accordion panel, a Dashboard panel) the default is
12px, the container's own inset (`--salmon-group-gap`, see
[Spacing](/docs/layout/spacing)).

`rowGap` and `columnGap` set one axis and win over `gap`, for a wrapped row
whose lines sit closer than its items: `<Stack direction="horizontal" wrap
columnGap={4} rowGap={2}>`.

## Separators and other elements

`separator` puts content between every two children, for example a dot or a
rule. It is decorative (`aria-hidden`) and takes part in the gap; empty
children (`null`, `false`) get none.

```tsx
<Stack direction="horizontal" gap={2} separator="·">
  <span>Taipei</span>
  <span>3 orders</span>
  <span>Open</span>
</Stack>
```

`render` swaps the `<div>` for another element and gets the computed props:

```tsx
<Stack direction="horizontal" gap={4} render={(props) => <nav {...props} />} aria-label="Sections">
  …
</Stack>
```

To join fields and buttons into one control, use
[`Compact`](/docs/layout/compact).

## Rows that turn into columns

With `direction="horizontal"`, `verticalBelow` puts every child on its own
full line while the Stack itself is narrower than the given width, so a
side-by-side layout stacks up in a narrow column, a dialog or a small
screen. It measures the space the Stack gets, not the viewport.

```tsx
<Stack direction="horizontal" verticalBelow="48rem" gap={6}>
  <Stack.Item grow>
    <LayoutEditor />
  </Stack.Item>
  <SlotPanel />
</Stack>
```

It is pure CSS: the row wraps, and below the width each child's minimum
inline size is the full line. Two things follow. Below the width the
children are full width but keep their own height (`Stack.Item grow` does
not fill a height as it does in a vertical Stack). In the row, each child's
minimum inline size is 0, so children shrink below their content width
instead of overflowing; pick a width at which the row fits.

## Full screen

A Stack shown full screen (`requestFullscreen()` on its `ref`) gets the
page surface (`--salmon-surface-base`) behind it instead of the browser's
black, 16px of padding (`--salmon-stack-fullscreen-padding`, any `padding`
value) and scrolls when its content is taller than the screen.

## Fields

Salmon UI fields (`TextField` and the others, `.salmon-field`, and the
dropdown fields, `.salmon-dropdown-field`) are inline-flex. In a vertical
Stack the default `align="stretch"` makes each field fill the width, the
usual vertical form. In a horizontal Stack they keep their content width;
`align="end"` lines a row of fields and a button up at the bottom. A field
inside a wrapper element, such as a `Stack.Item` (in either direction),
takes `fullWidth` to fill that element. (In a [`Grid`](/docs/layout/grid)
a field fills the column also inside a `Grid.Item`.)

A standalone `Switch` or `Checkbox` is the exception: it stays as wide as
its control and label in a vertical Stack too, so a press on the empty
space beside it does not toggle it.

## Stack.Item

`Stack.Item` (also exported as `StackItem`) with `grow` takes the space
left on the main axis and lets its content shrink into it. In a vertical
Stack with a definite height, a Data Grid with `height="100%"` inside it
fills the rest.

```tsx
<Stack style={{ blockSize: 400 }}>
  <h2>Orders</h2>
  <Stack.Item grow>
    <DataGrid height="100%" … />
  </Stack.Item>
</Stack>
```

Because the item may shrink to 0, a short Stack squeezes it when the
content around it needs the room. `minSize` (a number of pixels or a CSS
length) keeps the item at least that size on the main axis (its height in
a vertical Stack, its width in a horizontal one); the Stack then overflows
and its scrolling ancestor scrolls, so the content after the item stays
below it instead of being covered.

```tsx
<Stack style={{ blockSize: '100%' }}>
  <Filters />
  <Stack.Item grow minSize={240}>
    <DataGrid height="100%" … />
  </Stack.Item>
  <Footer />
</Stack>
```

Only a `Stack.Item grow` shrinks: in a vertical Stack the other children
keep their content height (a Card, which hides its overflow, is not
clipped). When they and the items' `minSize` need more than the Stack's
height, the Stack overflows and its scrolling ancestor scrolls.

Set the minimum on the item rather than the grid's `minHeight` when other
content follows the item: a grid's `minHeight` only keeps the grid tall, so
the item stays small and the grid overflows onto that content. With
`verticalBelow`, an item with `minSize` takes the larger of the two minimum
widths.

## A row of buttons

`<ButtonGroup attached={false}>` from `@salmonui/buttons/button` spaces
its buttons by itself, so a row of buttons does not need a Stack.

API reference: [`@salmonui/layout/stack`](/docs/reference/layout/stack).
