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
| `gap` | a number of spacing steps, or a CSS length | `4` (1rem) |
| `align` | `'start'`, `'center'`, `'end'`, `'stretch'`, `'baseline'` | `'stretch'` |
| `justify` | `'start'`, `'center'`, `'end'`, `'between'` | `'start'` |
| `wrap` | `boolean` | off |

## Gap

A number counts spacing steps of 0.25rem: `gap={2}` is 0.5rem (8px),
`gap={4}` is 1rem (16px, the default), `gap={6}` is 1.5rem (24px) and
`gap={8}` is 2rem. A string is a CSS length used as is: `gap="12px"`.

This numbering is **not** the theme's `--salmon-space-N` tokens, which are
0, 2, 4, 8, 12, 16, 24, 32 and 48px for N = 0 to 8. `gap={3}` is 12px,
but `--salmon-space-3` is 8px. To use a token, pass it as a string:
`gap="var(--salmon-space-5)"`.

The `--salmon-stack-gap` variable changes the default gap for a subtree.

## Fields

Salmon UI fields (`TextField` and the others, `.salmon-field`, and the
dropdown fields, `.salmon-dropdown-field`) are inline-flex. In a vertical
Stack the default `align="stretch"` makes each field fill the width, the
usual vertical form. In a horizontal Stack they keep their content width;
`align="end"` lines a row of fields and a button up at the bottom. A field
inside a wrapper element, such as a `Stack.Item grow` in a horizontal
Stack, takes `fullWidth` to fill that element.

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

## A row of buttons

`<ButtonGroup attached={false}>` from `@salmonui/buttons/button` spaces
its buttons by itself, so a row of buttons does not need a Stack.

API reference: [`@salmonui/layout/stack`](/docs/reference/layout/stack).
