---
title: Message (Alert)
description: Inline status messages with tones, variants, a built-in icon, actions, a close button, a page banner and an error boundary, rendered on the server and announced only when you ask for a live region. Also exported as Alert.
category: Components
order: 10
demos: [message-basic]
---

`Alert` is an alias of `Message`: the same component, imported from the same
entry. It is inline page content, not antd's imperative `message` API; for
that, see [Toast](/docs/notifications/toast).

```tsx
import { Message } from '@salmonui/notifications/message';
import '@salmonui/notifications/message/styles.css';

<Message tone="warning" title="Storage almost full">
  You have used 95% of your quota.
</Message>;
```

`Message` is page content. Its entry is not a `"use client"` module and the
body calls no hooks, so a React Server Component renders it. The client code
is in `"use client"` islands: the close button, the self-hiding root of a
`dismissible` message and `MessageErrorBoundary`.

## Content, tones and variants

- `children` is the content (any React node) and `title` an optional heading
  line above it.
- `tone`: `'neutral'` (default), `'primary'`, `'info'`, `'success'`,
  `'warning'`, `'danger'`. With `banner` the default is `'warning'`.
- `banner`: a full-width strip without side borders or rounded corners, for
  the top of a page.
- `variant`: `'soft'` (default), `'outline'`, `'solid'`.
- `icon`: each tone has a built-in inline SVG icon; pass a node to replace it
  or `false` to hide it. The icon is always decorative
  (`aria-hidden`).
- `action`: nodes after the content, usually a `Button`.
- `align`: `'start'` (default), `'center'`, `'end'` aligns the content,
logically, so `'end'` is the left edge under `dir="rtl"`.

Every choice is a `data-*` styling hook on `.salmon-message` (`data-tone`,
`data-variant`, `data-align`, `data-banner`), written only when its prop is
set (`banner` also writes `data-tone="warning"`); the stylesheet applies the
defaults when it is absent. `data-closing` is set while a `dismissible`
message closes. Parts:
`.salmon-message-icon`, `.salmon-message-body` (title and content),
`.salmon-message-title`, `.salmon-message-action`, `.salmon-message-dismiss`.
`className`, `style`, `ref` and every other DOM prop go to the message
element.

<!-- demo: message-basic -->

## Dismissing and hiding

`onDismiss` shows a close button at the inline end. It is a native
`<button>`, so Enter and Space activate it, and its accessible name is
`localeText.dismiss` (default `"Dismiss"`). `dismissIcon` replaces the cross.
Without `dismissible` the message does not hide itself: the application owns
the visibility and sets `hidden` or unmounts it.

```tsx
const [open, setOpen] = useState(true);
<Message tone="info" hidden={!open} onDismiss={() => setOpen(false)}>
  Version 2 is ready.
</Message>;
```

`hidden` is the native attribute; conditional rendering works as
well. Persisting the hidden state across reloads is the application's state:
store it where the rest of your UI state lives and pass `hidden`.

### Self-hiding messages

With `dismissible` the message shows the close button and hides itself when it
is pressed. It collapses, then unmounts and calls `onAfterClose`; under
`prefers-reduced-motion` there is no transition.

```tsx
<Message dismissible onAfterClose={() => console.log('closed')}>
  Version 2 is ready.
</Message>
```

`onDismiss` then only reports the press; call `event.preventDefault()` in it to
keep the message. A dismissed message stays closed: to show it again, give it a
new `key`.

## Error boundary

`MessageErrorBoundary` (alias `AlertErrorBoundary`) renders its children and,
if one throws while rendering, shows a `danger` message with `live="assertive"`
instead. By default the message holds only the error as text. `title` and
`description` take a node or a function of the error, `onError` receives the
error and React's error info, and the other `Message` props go to the fallback.
To try the children again, give the boundary a new `key`. It is a client
component, so pass function props from a client component.

```tsx
import { MessageErrorBoundary } from '@salmonui/notifications/message';

<MessageErrorBoundary key={attempt} title="Something went wrong" description={(error) => String(error)} onError={report}>
  <Chart />
</MessageErrorBoundary>;
```

## Live announcements

A message has no live role by default: a message present at load is page
content. A live role on every message would
make a server-rendered page announce all of its messages on load and
interrupt the user.

For a message that appears later, as feedback, set `live`:

- `live="polite"` renders the message inside a `role="status"` region
  (`aria-live="polite"`).
- `live="assertive"` uses `role="alert"`; keep it for urgent errors.

The region (`.salmon-message-live`) is rendered even while the message is
`hidden`, and the message is inserted into it when it shows, so the insertion
is announced. Keep the component mounted and toggle `hidden` rather than
mounting it with the content.

```tsx
<Message live="polite" tone="success" hidden={!saved}>
  Changes saved.
</Message>
```

## Right-to-left and localization

The stylesheet uses logical properties only: in a `dir="rtl"` container the
icon sits on the right and the close button on the left. Strings come from
`localeText` (`dismiss`, the close button label) or from the `message` family
of `LocaleProvider`. The close button island reads that context, so the
message body stays a server component. `className`, `style`, `ref` and other
DOM props reach the message element.

API reference: [`@salmonui/notifications/message`](/docs/reference/notifications/message).
