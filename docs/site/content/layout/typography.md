---
title: Typography
description: Text, Title, Paragraph and Link with tones and decorations, a copy button, truncation by lines with expand, suffix and tooltip, and server rendering.
category: Display
order: 40
demos: [typography, typography-truncate, typography-editable]
---

`Text` (`<span>`), `Title` (`<h1>` to `<h5>`), `Paragraph` (`<p>`) and `Link`
(`<a>`) style text with the theme tokens. They live in
`@salmonui/layout/typography` with their own stylesheet.

```tsx
import { Link, Paragraph, Text, Title } from '@salmonui/layout/typography';
import '@salmonui/layout/typography/styles.css';

<Title level={2}>Release notes</Title>
<Paragraph>
  Read the <Link href="/changelog">changelog</Link>.
</Paragraph>
<Text tone="secondary" size="sm">Updated today</Text>;
```

<!-- demo: typography -->

## Server Components

Without `copyable` or `truncate` the components have no client code and render
in React Server Components. With either one they render a client component, so
options that are functions (`copyable.text`, `onCopy`, `renderButton`,
`renderSymbol`, `renderTooltip`, `onTruncatedChange`, `render`) must be passed
from a client component.

## Text

- `level` (`Title`): `1` (default) to `5`, the heading element and its size.
- `size` (`Text`, `Paragraph`, `Link`): `'sm'`, `'md'` or `'lg'`. `Paragraph`
  defaults to `'md'`; `Text` and `Link` inherit the surrounding size.
- `tone`: `'neutral'`, `'secondary'`, `'primary'`, `'info'`, `'success'`,
  `'warning'` or `'danger'`.
- `strong` (not on `Title`), `italic`, `underline`, `strikethrough`, `code`,
  `mark` and `keyboard` wrap the text in `<strong>`, `<em>`, `<u>`, `<del>`,
  `<code>`, `<mark>` and `<kbd>`.
- `shimmer` moves a light across the text, for content on its way
  ("Thinking…"), and sets `aria-busy`. `{ duration: 2 }` is the seconds one pass
  takes (default 1), `{ duration: [2, 0.5] }` also the pause after it (default
  1). Nothing moves with reduced motion.
- `disabled` mutes the text, stops selection, sets `aria-disabled` and
  disables the copy and expand buttons. A disabled `Link` also loses `href`
  and `onClick` and keeps `role="link"`.
- `actions` adds your own controls next to the text, for example an edit
  button. `actionsPlacement` (`'end'` by default, or `'start'`) places them
  and the copy button.
- `render(props)` renders another root element; spread `props` on it.
- A `Link` with `target="_blank"` and no `rel` gets
  `rel="noopener noreferrer"`.

`Paragraph` and `Title` have no margin. Space them with `Stack`.

## Copy

`copyable` adds a button that copies the text content. After a copy the icon
becomes a check mark for three seconds and "Copied" is announced.

- `text`: another string, or a function returning a string or a promise.
- `format`: `'text/plain'` (default) or `'text/html'`.
- `icon`, `copiedIcon`: replace the icons.
- `tooltip`: `{ copy, copied }` sets the title and accessible name of the
  button; `false` removes the title and keeps the name.
- `tabIndex` of the button.
- `onCopy(text)`, `onCopyError(error)`.
- `renderButton(props, { copied })` renders the button, for example inside a
  `Tooltip` (pass `tooltip: false` so that only one tooltip shows).

```tsx
<Text
  copyable={{
    text: apiKey,
    tooltip: false,
    renderButton: (props, { copied }) => (
      <Tooltip content={copied ? 'Copied' : 'Copy API key'}>
        <button {...props} />
      </Tooltip>
    ),
  }}
>
  API key
</Text>
```

On pages without the Clipboard API (plain `http` on a local network) the copy
uses `document.execCommand('copy')`.

## Truncation

`truncate` cuts the text to one line; `truncate={{ lines: 3 }}` to three. The
cut is CSS, so it applies to the server render.

- `expandable`: adds an expand button at the end of the last line while text
  is cut. `'collapsible'` keeps a button that collapses it again. With several
  `lines` the text is cut to make room for the button after hydration; a child
  element is then kept or left out as a whole. A clamped `Text` or `Link` is
  an inline block, at most as wide as its container; expanded, it is inline
  again.
- `expanded`, `defaultExpanded`, `onExpandedChange(expanded)`.
- `renderSymbol(expanded)`: the content of the button.
- `suffix`: stays visible after the ellipsis, and follows the text when
  nothing is cut. `children` must be a string or a number. The full text stays
  available to screen readers and is what the copy button copies. The server
  render holds the full text; the string is shortened after hydration.
- `tooltip`: a native `title` while cut. `true` is the full text.
- `renderTooltip(content, { truncated, text })`: wraps the text element.
- `onTruncatedChange(truncated)`.

```tsx
import { Tooltip } from '@salmonui/overlays/tooltip';

<Text
  truncate={{
    renderTooltip: (content, { truncated, text }) => (
      <Tooltip content={text} disabled={!truncated}>
        {content}
      </Tooltip>
    ),
  }}
>
  {description}
</Text>;
```

<!-- demo: typography-truncate -->

## Editable text

There is no built-in edit mode. Put an `InlineEdit` from
`@salmonui/editors/inline-edit` inside a `Title` or `Paragraph`, and pass
`style={{ font: 'inherit', color: 'inherit' }}` so that it takes their type
styles.

<!-- demo: typography-editable -->

## Localization

`localeText` overrides `copy`, `copied`, `expand` and `collapse`. A
`LocaleProvider` sets them under `typography`.

## Accessibility

- The buttons of a `Title` or `Link` are placed outside the heading or anchor,
  so they are not part of its name.
- Cut text is still read in full by screen readers. Child elements left out
  before a multi-line expand button are read as plain text until it is
  expanded.
- A tooltip on text that is not focusable is out of reach for keyboard users;
  use `expandable` when they need the rest.
- A `Link` inside a paragraph or another Typography element is underlined.

## CSS hooks

`className` and `style` reach the text element; `classNames` and `styles` take
`row`, `content`, `controls`, `copy` and `expand`. The hooks are
`.salmon-typography` (`data-kind`, `data-level`, `data-size`, `data-tone`,
`data-disabled`, `data-shimmer`, `data-lines`, `data-inline`), `.salmon-typography-row` around a `Title` or
`Link` with buttons, `.salmon-typography-content`,
`.salmon-typography-controls`, `.salmon-typography-copy` (`data-copied`) and
`.salmon-typography-expand`.

API reference: [`@salmonui/layout/typography`](/docs/reference/layout/typography).
