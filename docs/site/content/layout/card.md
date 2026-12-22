---
title: Card
description: A server-component card with header, media, body, actions and separator parts, vertical or horizontal, rendered as a div, an article or a link.
category: Containers
order: 10
demos: [card, card-options, card-padding]
---

`Card` groups content about one subject. It ships as stable CSS classes
plus thin typed parts. None of the parts is a client component, so a card renders in React Server Components with no
JavaScript. It lives in `@salmonui/layout/card` with its own stylesheet.

```tsx
import { Card } from '@salmonui/layout/card';
import { Avatar } from '@salmonui/layout/avatar';
import { Button } from '@salmonui/buttons/button';
import '@salmonui/layout/card/styles.css';
import '@salmonui/layout/avatar/styles.css';
import '@salmonui/buttons/button/styles.css';

export function Profile() {
  return (
    <Card render={(props) => <article {...props} />}>
      <Card.Header media={<Avatar name="Ada Lovelace" shape="circle" />}>
        <Card.Title>Ada Lovelace</Card.Title>
        <Card.Description>Mathematician</Card.Description>
      </Card.Header>
      <Card.Body>Wrote the first algorithm intended for a machine.</Card.Body>
      <Card.Separator />
      <Card.Actions>
        <Button tone="primary">Follow</Button>
      </Card.Actions>
    </Card>
  );
}
```

<!-- demo: card -->

## Title, cover and actions as props

For a plain card, `title`, `extra`, `cover` and `actions` build the parts; the
children become the body. Write the parts yourself when the header needs a
description, an avatar or another heading level.

```tsx
<Card title="Orders" extra={<a href="/orders">All orders</a>} actions={<Button>Export</Button>}>
  12 open orders
</Card>
```

<!-- demo: card-options -->

| Prop | Effect |
| --- | --- |
| `title`, `extra` | a header, with `extra` at its inline end (`Card.Header` has `extra` too) |
| `cover` | a `Card.Media` between the header and the body |
| `actions` | a `Card.Actions` below the body; one node or an array |
| `loading` | a skeleton in place of the body, with `aria-busy`; on a Card made of parts it replaces them all, so set it on the `Card.Body` to keep the header |
| `hoverable` | a shadow while the pointer is over the card |
| `variant` | `'outlined'` (default) or `'borderless'` |
| `inner` | the look of a titled card inside another card's body |

`title` is the card's heading, not the HTML `title` attribute.

## Parts

| Part | Element and class |
| --- | --- |
| `Card` | `<div class="salmon-card">`; `render` swaps it (`<article>`, `<a>`) |
| `Card.Header` | `.salmon-card-header` with a `media` slot and a caption |
| `Card.Title` | `<h3 class="salmon-card-title">` (`level` 1 to 6) |
| `Card.Description` | `<p class="salmon-card-description">` |
| `Card.Media` | `.salmon-card-media`, full-bleed `<img>` / `<video>`, optional `title` overlay |
| `Card.Body` | `.salmon-card-body`; `loading` shows a skeleton |
| `Card.Grid` | `.salmon-card-grid`, cells edge to edge; `columns` (default 3) |
| `Card.GridItem` | `.salmon-card-grid-item`; `hoverable` (default on) |
| `Card.Actions` | `.salmon-card-actions`, `orientation: 'horizontal' \| 'vertical'` |
| `Card.Separator` | `<hr class="salmon-card-separator">` |

Every part is also exported flat (`CardHeader`, `CardTitle`, ...) for
server-component trees. The classes are stable styling hooks, so plain
markup with `.salmon-card` classes also works.

- The header `media` slot takes any node; for a round header image use
  `Avatar` with `shape="circle"`.
- `orientation="horizontal"` puts media and content side by side; it
  mirrors in RTL.
- Stacked sections inside a horizontal card have no dedicated class: nest
  `Card.Body` elements in your own grid.
- A whole-card link is `render={(p) => <a {...p} href="/ada" />}`; keep
  buttons out of a linked card.

## Cells

`Card.Grid` directly in the Card divides it into equal cells with a line
between them, at most `columns` (default 3) and fewer when the card is narrow
(a cell is at least `--salmon-card-grid-min-column-size`, 10rem, wide).

```tsx
<Card>
  <Card.Header>
    <Card.Title>Reports</Card.Title>
  </Card.Header>
  <Card.Grid columns={2}>
    <Card.GridItem>Sales</Card.GridItem>
    <Card.GridItem>Stock</Card.GridItem>
  </Card.Grid>
</Card>
```

## Tabs in a card

Put [`Tabs`](/docs/navigation/tabs) directly in the Card, after the header. The
tab list runs edge to edge with its text on the header's inset line, and each
`TabPanel` brings the padding of a body.

```tsx
<Card>
  <Card.Header>
    <Card.Title>Customer</Card.Title>
  </Card.Header>
  <Tabs defaultValue="orders">
    <TabList aria-label="Customer">
      <Tab value="orders">Orders</Tab>
      <Tab value="notes">Notes</Tab>
    </TabList>
    <TabPanel value="orders">…</TabPanel>
    <TabPanel value="notes">…</TabPanel>
  </Tabs>
</Card>
```

## Padding

`padding` sets the padding of the header, the body and the actions on both
axes: `'none'`, `'sm'` (0.75rem, 12px), `'md'` (1rem, 16px) or `'lg'`
(1.5rem, 24px).

```tsx
<Card padding="lg">…</Card>
```

<!-- demo: card-padding -->

Without the prop the padding comes from the `--salmon-card-padding-block`
and `--salmon-card-padding-inline` variables, and without those it is
12px on both axes, the same as `'sm'`. A body after a header
still has no top padding. A nested card does not inherit its parent's
`padding`.

Inside the body, a Stack, Grid or FormRenderer without its own `gap`
spaces its children 12px apart, and the buttons of `Card.Actions` are 8px
apart ([Spacing](/docs/layout/spacing)).

## A Data Grid or Table in a card

In a padded body a framed container (a Data Grid, a Table, an Accordion,
another Card) takes the medium corner radius, one level below the card's.
Dialog, Drawer and Popover do the same for their content.

To fill the card edge to edge, put the `DataGrid` or `Table` directly in the
`Card`, or in the `Card.Body` of a `padding="none"` card. It drops its own
border and corners and follows the card's; next to a header or the actions
it keeps a straight edge with one separator line, so no `Card.Separator` is
needed there.

```tsx
<Card>
  <Card.Header>
    <Card.Title>Orders</Card.Title>
  </Card.Header>
  <DataGrid aria-label="Orders" data={orders} columns={columns} />
</Card>
```

API reference: [`@salmonui/layout/card`](/docs/reference/layout/card) and [`@salmonui/layout/avatar`](/docs/reference/layout/avatar).
