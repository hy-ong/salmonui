---
title: TypeScript
description: Get the props, a single prop type and the ref type of a Salmon UI component with React's ComponentProps and ComponentRef and indexed access types; covers GetProps, GetProp and GetRef helpers.
category: TypeScript
order: 180
---

Salmon UI has no type helpers of its own for reading a component's types.
`ComponentProps` and `ComponentRef` from React 19's types, plus TypeScript's
indexed access types, cover them.

## Coming from `GetProps` helpers

| Helper | Salmon UI |
| --- | --- |
| `GetProps<typeof X>` | `ComponentProps<typeof X>`, or the `XProps` type the component exports |
| `GetProp<typeof X, 'p'>` | `NonNullable<ComponentProps<typeof X>['p']>`; add `[number]` for the element of an array prop |
| `GetRef<typeof X>` | `ComponentRef<typeof X>` |

## Example

```tsx
import { useRef, type ComponentProps, type ComponentRef } from 'react';
import { Button, type ButtonProps } from '@salmonui/buttons/button';
import { Anchor, type AnchorProps } from '@salmonui/navigation/anchor';

// All props: from the component, or by the exported name.
type SaveButtonProps = ComponentProps<typeof Button>; // same as ButtonProps

// One prop. NonNullable drops the `undefined` of an optional prop.
type ButtonSize = NonNullable<ComponentProps<typeof Button>['size']>; // 'sm' | 'md' | 'lg'

// The element of an array prop.
type Section = NonNullable<ComponentProps<typeof Anchor>['items']>[number]; // AnchorItem

const size: ButtonSize = 'sm';
const sections: AnchorProps['items'] = [{ href: '#setup', label: 'Setup' } satisfies Section];

export function Example(props: ButtonProps) {
  // The ref type: HTMLButtonElement.
  const button = useRef<ComponentRef<typeof Button>>(null);
  const saveProps: SaveButtonProps = props;

  return (
    <>
      <Anchor items={sections} />
      <Button {...saveProps} ref={button} size={size} onClick={() => button.current?.focus()}>
        Save
      </Button>
    </>
  );
}
```

## Generic components

A component with a type parameter, such as `DataGrid<Row>`, loses it through
`ComponentProps<typeof DataGrid>`: `Row` becomes `unknown`. Use the exported
props type and pass the row type yourself:

```ts
import type { DataGridProps } from '@salmonui/data-grid';

type Order = { id: number; customer: string };
type OrderGridProps = DataGridProps<Order>;
type OrderColumns = DataGridProps<Order>['columns'];
```
