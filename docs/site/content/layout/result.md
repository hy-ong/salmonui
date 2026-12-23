---
title: Result
description: The outcome of an operation, or a 404, 403 or 500 page, with a status graphic, a title, a description and actions.
category: Containers
order: 8
demos: [layout-result]
---

`Result` shows how an operation ended, or why a page cannot be shown. It lives
in `@salmonui/layout/result` with its own stylesheet and renders in React
Server Components.

```tsx
import { Result } from '@salmonui/layout/result';
import { Button } from '@salmonui/buttons/button';
import '@salmonui/layout/result/styles.css';

<Result status="success" title="Order placed" action={<Button tone="primary">View order</Button>} />
```

<!-- demo: layout-result -->

## Props

- `status`: `'success'`, `'error'`, `'info'` (default), `'warning'`, or the
  error pages `404`, `403` and `500` (number or string).
- `title`: the heading line. Omit it for the built-in title of the status;
  `null` or `false` shows none.
- `description`: secondary text below the title.
- `action`: usually one or more `Button`s.
- `icon`: replaces the built-in graphic; `null` or `false` hides it. It is
  decorative (`aria-hidden`).
- children: more detail, in a filled box below the actions.

The parts are `.salmon-result-icon`, `-title`, `-description`, `-action` and
`-content`; `classNames` and `styles` take `icon`, `title`, `description`,
`action` and `content`. Set `--salmon-result-padding` to change the outer padding.

## Localization

The built-in titles come from the `result` entry of
[`LocaleProvider`](/docs/data-grid/locale-provider); `localeText` on the
component wins.

API reference: [`@salmonui/layout/result`](/docs/reference/layout/result).
