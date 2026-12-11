---
title: Container
description: A server-component page wrapper that pads its content and steps its width by the space it gets, centered, so pages stay readable on ultrawide screens.
category: Containers
order: 5
demos: [container, admin-page, sign-in-page]
---

`Container` spaces a page: it pads its content on both axes and, by
default, steps its width through fixed sizes, centered, by the space it
gets. On ultrawide screens (2560, 3440, 3840px wide) the content stays
1536px wide in the middle instead of stretching. Layout inside it, a grid
or a flex row, is your own CSS. It is plain markup and CSS with no
JavaScript, so it renders in React Server Components. It lives in
`@salmonui/layout/container` with its own stylesheet.

The usual place is the main area of a `SidebarLayout`, which has no
padding of its own:

```tsx
import { Container } from '@salmonui/layout/container';
import { SidebarLayout, SidebarMain, SidebarPanel } from '@salmonui/navigation/sidebar-layout';
import '@salmonui/layout/container/styles.css';
import '@salmonui/navigation/sidebar-layout/styles.css';

export function Page() {
  return (
    <SidebarLayout>
      <SidebarPanel navigation aria-label="Sections">…</SidebarPanel>
      <SidebarMain>
        <Container>
          <h1>Orders</h1>
          <div className="orders-grid">…</div>
        </Container>
      </SidebarMain>
    </SidebarLayout>
  );
}
```

```css
.orders-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
  gap: var(--salmon-space-5);
}
```

<!-- demo: container -->

## Width

By default the width steps: once the space the Container gets is at least
a step wide, the Container is exactly that step wide, centered; below the
first step it fills the space.

| Available width | Container width |
| --- | --- |
| under 640px | the full width |
| 640px and up | 640px |
| 768px and up | 768px |
| 1024px and up | 1024px |
| 1280px and up | 1280px |
| 1536px and up | 1536px, however wide the screen |

The steps follow **the width available to the Container, not the
viewport**. In the main area of a `SidebarLayout` that is the viewport
minus the sidebar, and it changes when the sidebar collapses: with a 16rem
sidebar on a 1600px screen the main area is 1344px wide, so the Container
is 1280px. Each width includes the padding (`box-sizing: border-box`), so
the content is the step minus the inline padding.

- `maxWidth` sets one fixed cap instead of the steps: a number of pixels
  or a CSS length (`maxWidth={1200}`, `maxWidth="72rem"`). Below the cap
  the Container fills the space.
- `maxWidth="none"` uses the full width, for pages such as a wide Data
  Grid.
- To use a fixed cap everywhere, set the variable (on `:root` or on any
  ancestor): `--salmon-container-max-inline-size: 1280px`.

### Markup

To measure the space it gets, a Container renders two elements: an outer
`.salmon-container-frame`, as wide as its parent, and the padded, centered
`.salmon-container` inside it. `className`, `style`, `ref` and every other
prop go to the inner `.salmon-container`, so a grid or flex class on the
Container lays out its children.

The frame is a CSS size container (`container-type: inline-size`). It
does not affect fixed, absolute or sticky descendants, stacking or
overflow, so overlays, sticky table headers and a Data Grid inside a
Container behave as anywhere else. Two limits follow from it:

- The frame takes its width from its parent, never from its content.
  Inside a parent that sizes to its content (`display: inline-block`, a
  float, `width: max-content`) the Container collapses; give such a parent
  a width.
- CSS counters (`counter-increment`, `counter-set`) and quotes inside a
  Container do not continue the ones outside it.

## Padding

| Variable | Default |
| --- | --- |
| `--salmon-container-max-inline-size` | unset: the steps above |
| `--salmon-container-gutter` | `var(--salmon-space-5)` (16px) |
| `--salmon-container-padding-block` | the gutter |
| `--salmon-container-padding-inline` | the gutter |

The Container pads all four sides by one gutter, 16px by default.
Set `--salmon-container-gutter` to a fixed length to opt out, or a
padding variable to change one axis only.

A [`Stack`](/docs/layout/stack) directly inside the Container lays out
the page's sections, so without a `gap` prop its gap is the gutter too:
the space between a filter Card and a Data Grid matches the space between
them and the sidebar. A `gap` prop, or `--salmon-stack-gap` on an
ancestor, still wins, and a Stack nested deeper keeps its usual default
(1rem, or 12px inside a container such as a Card body; see
[Spacing](/docs/layout/spacing)).

## Fill the height

`fill` makes the frame and the Container take the full height of their
parent, and the Container becomes a flex column. A [`Stack`](/docs/layout/stack)
directly inside takes the height left (a `Stack.Item grow` also works as a
direct child). The Container stylesheet carries the Stack rules for this.

The parent needs a definite height, for example the main area of
`<SidebarLayout height="100dvh">`.

```tsx
<SidebarLayout height="100dvh">
  <SidebarPanel navigation aria-label="Sections">…</SidebarPanel>
  <SidebarMain>
    <Container fill maxWidth="none">
      <Stack>
        <h2>Orders</h2>
        <Stack.Item grow>
          <DataGrid height="100%" … />
        </Stack.Item>
      </Stack>
    </Container>
  </SidebarMain>
</SidebarLayout>
```

<!-- demo: admin-page -->

Who scrolls: a Data Grid with `height="100%"` inside a `Stack.Item grow`
scrolls its own rows. The Stack's other children keep their content
height, so when they and the item's `minSize` are taller than the
Container, the content overflows and the SidebarLayout main area scrolls.

## Centered card (sign-in page)

A sign-in, sign-up or password-reset page is a narrow Card in the middle
of the viewport. `minHeight` gives the Container a minimum height (a
number of pixels or a CSS length, padding included), so with `fill` it
is a flex column at least that tall whatever its parent's height; a
`Stack justify="center"` inside centers the Card in it. `maxWidth` keeps
the Card narrow (28rem, padding included) and centers it across; below
that width it fills the screen.

```tsx
import { Button } from '@salmonui/buttons/button';
import { Form } from '@salmonui/inputs/form';
import { TextField } from '@salmonui/inputs/text-field';
import { Card } from '@salmonui/layout/card';
import { Container } from '@salmonui/layout/container';
import { Stack } from '@salmonui/layout/stack';

export function SignInPage() {
  return (
    <Container fill minHeight="100dvh" maxWidth="28rem">
      <Stack justify="center">
        <Card padding="lg">
          <Card.Header>
            <Card.Title>Sign in</Card.Title>
          </Card.Header>
          <Card.Body>
            <Form action={signIn}>
              <Stack>
                <TextField fullWidth name="email" label="Email" type="email" autoComplete="username" />
                <TextField fullWidth name="password" label="Password" type="password" autoComplete="current-password" />
                <Button fullWidth type="submit" tone="primary">Sign in</Button>
              </Stack>
            </Form>
          </Card.Body>
        </Card>
      </Stack>
    </Container>
  );
}
```

`Form` renders a bare `<form>` and lays nothing out: without the `Stack`
the fields and the button are inline boxes that sit side by side, each
as wide as its content (a password field is wider than an email field by
its reveal button), with no space between them. The `Stack` puts them in
a column 12px apart (the default inside a Card body) and `fullWidth`
makes each as wide as the Card.

`100dvh` includes the Container's block padding, so the page does not
scroll unless the Card is taller than the viewport, as long as the
document body has no margin of its own.

The page behind the Card needs no CSS of its own: the core stylesheet
paints the body with the theme's page surface and text color, and the
outermost `ThemeProvider` makes them follow its `colorScheme` (see
[Page background and text](/docs/data-grid/appearance#page-background-and-text)).

<!-- demo: sign-in-page -->

## Full screen

A Container shown full screen (`requestFullscreen()` on its `ref`, the
inner `.salmon-container`) gets the page surface (`--salmon-surface-base`)
behind it instead of the browser's black and scrolls when its content is
taller than the screen. The browser makes it the full screen size, so the
width steps do not apply; the padding stays.

API reference: [`@salmonui/layout/container`](/docs/reference/layout/container).
