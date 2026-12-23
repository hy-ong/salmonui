---
title: Compact
description: A server-component wrapper that joins fields, selects, pickers and buttons into one control, with addon cells for units and prefixes.
category: Containers
order: 7
demos: [compact]
---

`Compact` joins controls into one: a protocol in front of a `TextField`, a
unit `Select` after a `NumberField`, a search field with its `Button`. The
inner corners are square and the touching borders overlap. It lives in
`@salmonui/layout/compact` with its own stylesheet and renders in React
Server Components.

```tsx
import { Compact } from '@salmonui/layout/compact';
import { Button } from '@salmonui/buttons/button';
import { TextField } from '@salmonui/inputs/text-field';
import '@salmonui/layout/compact/styles.css';

<Compact fullWidth aria-label="Website">
  <Compact.Addon>https://</Compact.Addon>
  <TextField aria-label="Domain" />
  <Button>Check</Button>
</Compact>;
```

<!-- demo: compact -->

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `orientation` | `'horizontal'`, `'vertical'` | `'horizontal'` |
| `fullWidth` | the whole width of the container; the fields share what the buttons and addons leave | off |
| `size` | `'sm'`, `'md'`, `'lg'`: the default size of the controls inside | the nearest [`ConfigProvider`](/docs/data-grid/config-provider)'s |

`Compact.Addon` (also `CompactAddon`) is a cell for text or an icon, with a
`size` of `'sm'`, `'md'` or `'lg'` (default the size of the Compact, else
`'md'`).

- Put the controls directly in the Compact. It joins `TextField` and the
  other text fields, `NumberField`, `Select`, `Combobox`, `TreeSelect`,
  `DateField`, `TimeField`, the date and time pickers, `Button`,
  `ButtonGroup` and `Compact.Addon`.
- `size` on the Compact sizes every control in it; a control's own `size`
  wins.
- Name the fields with `aria-label`: a visible label or an error message
  makes one child taller than the others. To label the group, wrap it in a
  `Field` or give the Compact an `aria-label` (it is a `role="group"`).
- Buttons alone are a [`ButtonGroup`](/docs/buttons/button-group), which also
  passes its variant and size on.

## Your own control

A Compact sets the inherited `--salmon-control-radius` variable on each child,
as a `border-radius` value. A control of your own joins in by reading it:

```css
.my-control {
  border-radius: var(--salmon-control-radius, var(--salmon-radius-md));
}
```

API reference: [`@salmonui/layout/compact`](/docs/reference/layout/compact).
