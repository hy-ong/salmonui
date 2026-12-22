---
title: Page Layout
description: A server-component page frame with a header bar, a content area and a footer that stays at the bottom, for pages without a sidebar.
category: Containers
order: 5
demos: [page-layout]
---

`PageLayout` is the frame of a page without a sidebar: a header, the content
and a footer. It is at least as tall as the screen and the content takes the
height left, so the footer of a short page stays at the bottom. It lives in
`@salmonui/layout/page-layout` with its own stylesheet and renders in React
Server Components.

```tsx
import { Container } from '@salmonui/layout/container';
import { PageContent, PageFooter, PageHeader, PageLayout } from '@salmonui/layout/page-layout';
import '@salmonui/layout/container/styles.css';
import '@salmonui/layout/page-layout/styles.css';

export function Page() {
  return (
    <PageLayout>
      <PageHeader sticky>Acme</PageHeader>
      <PageContent>
        <Container>…</Container>
      </PageContent>
      <PageFooter>Acme Ltd.</PageFooter>
    </PageLayout>
  );
}
```

<!-- demo: page-layout -->

| Part | Element | Notes |
| --- | --- | --- |
| `PageLayout` | `<div>` | `minHeight`: a number of pixels or a CSS length, default `'100dvh'` |
| `PageHeader` | `<header>` | a row at least 48px high, as the app bar; `sticky` keeps it at the top |
| `PageContent` | `<main>` | no padding: put a [`Container`](/docs/layout/container) inside |
| `PageFooter` | `<footer>` | secondary text on the page gutter |

The parts are also `PageLayout.Header`, `PageLayout.Content` and
`PageLayout.Footer`. Every part is optional. The
`--salmon-page-layout-padding-inline` variable sets the inline padding of the
header and the footer (default 16px).

A [Toolbar](/docs/navigation/toolbar) in the header brings its own padding: set
the variable to `0px` on the `PageHeader`.

## With a sidebar

A page with a sidebar uses
[`SidebarLayout`](/docs/navigation/sidebar-layout). For a footer in its main
area, put a PageLayout there with the height of that area:

```tsx
<SidebarLayout height="100dvh">
  <SidebarPanel navigation aria-label="Sections">…</SidebarPanel>
  <SidebarMain>
    <PageLayout minHeight="100%">
      <PageContent>…</PageContent>
      <PageFooter>Acme Ltd.</PageFooter>
    </PageLayout>
  </SidebarMain>
</SidebarLayout>
```

API reference: [`@salmonui/layout/page-layout`](/docs/reference/layout/page-layout).
