---
title: Toast
description: A global toast() for client code and a labelled toast region rendered on the server, with loading and awaitable toasts, stacking, pause on hover and focus, actions, countdown bars, logical placement, F6 navigation and no React render per timer tick.
category: Components
order: 30
demos: [toast-basic, toast-options]
---

```tsx
// layout.tsx
import { Toaster } from '@salmonui/notifications/toast';
import '@salmonui/notifications/toast/styles.css';
<Toaster />;

// any client event handler or effect
import { toast } from '@salmonui/notifications/toast';
toast.success('Saved');
```

`@salmonui/notifications/toast` has four parts:

- `toast`: the global queue. A `Toaster` without a `queue` prop renders it.
- `createToastQueue()`: your own queue, with the same methods as `toast`.
  It has no React and no DOM code, so non-React code (a fetch wrapper, a
  router callback) can call it.
- `Toaster`: the region that renders a queue.
- `useToast()`: the queue of the nearest `Toaster`, for components inside
  its `children`:

```tsx
function SaveButton() {
  const queue = useToast();
  return <Button onClick={() => queue.add({ title: 'Saved' })}>Save</Button>;
}

<Toaster>
  <SaveButton />
</Toaster>;
```

The entry is a `"use client"` module. On the server `Toaster` renders the
empty labelled region, so toasts that arrive after hydration are announced.
Toasts, timers and the top layer are client-only.

<!-- demo: toast-basic -->

## The global toast

`toast` is one queue per browser tab. Call it from client event handlers and
effects only, never during render.

- On the server every call is ignored and logs a development warning, because
  one module instance would otherwise serve every request. `add()` returns
  `''`, and the handle's `closed` promise is already resolved.
- React Server Components cannot call it: the entry is a client module.
- Two `Toaster`s without a `queue` both show the same toasts. Give a second
  one its own:

```tsx
export const uploads = createToastQueue({ max: 3 });

<Toaster />;
<Toaster queue={uploads} placement="topEnd" />;
```

## Shorthands and handles

`success`, `info`, `warning`, `error` and `loading` take a title, or an
options object, followed by further options. `error` uses `tone: 'danger'`;
`loading` shows a spinner and stays until updated or dismissed.

```tsx
toast.info('New version available', { dismissible: true });
toast.error({ title: 'Upload failed', description: 'The file is larger than 10 MB.' });
```

They, and `toast.open(options)`, return a handle with `id`, `closed`,
`update(options)` and `dismiss()`.

```tsx
const saving = toast.loading('Saving…');
await save();
saving.update({ loading: false, title: 'Saved', tone: 'success' });
const { reason } = await saving.closed;
```

The handle is deliberately not a thenable: an `async` function that returns
one would otherwise wait for the toast to close. Await `handle.closed`.

Adding an `id` that is on screen or waiting replaces that toast in place and
restarts its timer:

```tsx
toast.loading('Uploading…', { id: 'upload' });
toast.success('Uploaded', { id: 'upload' });
```

## Toast options

`toast.add(options)` returns the toast id; `toast.update(id, options)`
merges new options into the toast. The same methods exist on every queue.

| Option | Meaning |
| --- | --- |
| `id` | Your own id; adding it again replaces the toast |
| `title`, `description` | Heading line and body (`ReactNode`) |
| `content` | Replaces the default layout: icon, title, description and actions |
| `tone` | `'neutral'` (default), `'primary'`, `'info'`, `'success'`, `'warning'`, `'danger'` |
| `icon` | Replaces the built-in tone icon; `false` hides it |
| `loading` | Shows a spinner and keeps the toast until updated or dismissed |
| `variant` | `'notification'` (card) or `'message'` (compact line as wide as its text) |
| `placement` | Position of this toast; default: the `Toaster`'s |
| `duration` | Time on screen in ms: 5000 by default, `Infinity` keeps the toast |
| `progress` | Shows the countdown bar |
| `pauseOnHover` | Pauses the timers while the pointer is over this toast; default: the `Toaster`'s |
| `dismissible` | Shows a close button; Escape on the focused toast closes it too |
| `actions` | `{ label, onAction, altText }[]` buttons |
| `className`, `style` | Go to the toast element, for example a width |
| `onOpen`, `onBeforeClose`, `onClose`, `onClick` | Events |

```tsx
const id = queue.add({ title: 'Uploading', duration: Infinity });
// later
queue.update(id, { title: 'Uploaded', tone: 'success', duration: 5000, progress: true });
```

An update that sets `duration`, or changes the default one (`loading`,
`actions`), restarts the timer and the countdown bar.

## Timing

- The timer counts only while the toast is visible. It pauses while the
  pointer is over a toast, while focus is inside the region, and while the
  document is hidden, then resumes with the remaining time.
  `pauseOnHover={false}` on the `Toaster` turns the pointer pause off, and a
  toast's own `pauseOnHover` wins over the `Toaster`'s. The toast under the
  pointer decides for all timers; the space between two toasts keeps the last
  decision until the pointer reaches another toast or leaves.
  There is no separate extended timeout after hover: raise `duration` when
  a toast needs more time.
- A toast with `actions` stays until it is used or dismissed unless you set
  `duration` explicitly. A toast must not vanish before a keyboard or screen
  reader user can reach its action (WCAG 2.2.1).
- `queue.pause()` and `queue.resume()` pause every timer. Calls nest: each
  `pause()` needs its own `resume()`.
- The countdown bar (`progress`) is a CSS animation. Pausing toggles
  `data-paused` on the region, which sets `animation-play-state: paused`, so
  no React render happens while toasts count down. The bar shrinks toward
  the inline end and mirrors under `dir="rtl"`.

## Closing and events

- `queue.dismiss(id)` closes one toast and `queue.dismiss()` closes all of
  them (toasts still waiting in the queue are dropped without events).
- `onOpen(id)` runs when the toast enters the visible stack. To cancel a
  toast before it opens, do not call `queue.add()`.
- `onBeforeClose(event)` runs first; `event.preventDefault()` keeps the
  toast open. A kept toast that timed out stays until it is dismissed.
- `onClose({ id, reason })` reports why the toast closed: `'timeout'`,
  `'dismiss'` (close button or Escape), `'action'` (an action button),
  `'programmatic'` (`queue.dismiss()`) or `'overflow'` (dropped by
  `overflow: 'dropOldest'`). `handle.closed` resolves with the same object.
- An action closes its toast with reason `'action'` after `onAction` runs,
  unless `onAction` calls `event.preventDefault()`.
- `onClick` runs on any click inside the toast, buttons included.

## The stack

- `placement`: `'topStart'`, `'top'`, `'topEnd'`, `'bottomStart'`,
  `'bottom'`, `'bottomEnd'` (default). `Start` and `End` are logical, so
  they swap under `dir="rtl"`. The `Toaster`'s `placement` applies to toasts
  without their own.
- `offset` is the distance from the top or bottom edge (default 16 px): a
  number of pixels, a CSS length, or `{ top, bottom }`.
- `variant` sets the layout of toasts without their own.
- `newestOnTop` (default `true`) puts the newest toast first.
- `max` (default 5) is the number of visible toasts. With
  `overflow="queue"` (default) the others wait and start their timers when a
  slot frees; with `overflow="dropOldest"` the oldest toast closes with
  reason `'overflow'`. Both are props of the `Toaster` and options of
  `createToastQueue()`.
- `stack` collapses the toasts of a position into a pile once there are more
  than 3 (`stack={{ threshold: 5 }}` changes the number). Hover or focus
  spreads them out.
- On screens narrower than 480 px the stack spans the width of the viewport
  and respects the safe-area insets.

## Layering and containers

The region is `popover="manual"` and is shown with `showPopover()` after it
mounts, so it sits in the top layer above page content with no `z-index`.
A modal `<dialog>` opened later enters the top layer above it, so the
region is shown again each time one opens and stays on top.
Browsers without the Popover API get a fixed-position region.

`container` renders a scoped region inside another element instead.
Give that element `position: relative`. `null` renders nothing
until the element exists, so you can pass a ref callback's state:

```tsx
const [panel, setPanel] = useState<HTMLElement | null>(null);
<div ref={setPanel} style={{ position: 'relative' }} />
<Toaster container={panel} />;
```

<!-- demo: toast-options -->

While a modal `<dialog>` is open, the rest of the document is inert, so
toast actions cannot be used until the dialog closes. Toasts are still
announced.

## Accessibility

- The region is a `<section role="region">` landmark named by
  `localeText.notifications` (default `"Notifications"`). It is in the
  server HTML with a polite and an assertive live region that exist before
  any toast.
- Each toast is `role="status"`, or `role="alert"` for `tone="danger"`. A
  new toast is announced through the pre-existing live region: polite for
  most tones, assertive for `danger`. The announcement is the title, the
  description and each action's `altText`. Write `altText` as a keyboard
  hint, for example "Press F6 to reach Undo".
- F6 moves focus to the first toast of the stack and F6 again returns focus to where it
  was (`hotkey={false}` turns this off). Tab moves between the toasts and
  their buttons.
- Escape closes the focused toast if it is `dismissible`. Focus then moves
  to the next toast, or back to where F6 came from.
- The close button is named by `localeText.dismiss` (default `"Dismiss"`).

## Styling

`className`, `style`, `ref` and other DOM props go to the region. Hooks:
`.salmon-toaster` (`data-placement`, `data-paused`, `data-scoped`), one
`.salmon-toaster-list` per position (`data-placement`, `data-stacked`);
`.salmon-toast` (`data-tone`, `data-variant`, `data-closing`) with
the parts `.salmon-toast-body`, `-icon`, `-main`, `-title`, `-description`,
`-actions`, `-action`, `-dismiss`, `-progress`.

A toast enters and leaves with one short opacity and transform transition.
Under `prefers-reduced-motion` the transitions and the countdown animation
are off. The action and close buttons are native `<button>`
elements styled by the toast stylesheet, not `Button`, which keeps the
subpath small.

## Coming from `message` and `notification` calls

| Call or option | Salmon UI |
| --- | --- |
| `message.success('Saved')` | `toast.success('Saved', { variant: 'message' })` |
| `notification.open({ message, description })` | `toast.open({ title, description })` |
| `duration` in seconds | `duration` in ms, 5000 by default |
| `key` | `id` |
| `destroy(key)`, `destroy()` | `toast.dismiss(id)`, `toast.dismiss()` |
| `maxCount` | `max` with `overflow="dropOldest"` |
| `top`, `bottom` | `offset` |
| `placement` | `placement`, `bottomEnd` by default |
| `closable` | `dismissible`, `false` by default |

## Design notes

- Toast content is a `ReactNode`, never an HTML string, so there is nothing
  to sanitize.
- Toasts are transient and are not persisted; store what must survive a
  reload yourself.
- Direction comes from the inherited `dir` and strings from `localeText`.
- There are no lifecycle events or teardown method: mount and unmount the
  `Toaster`.

API reference: [`@salmonui/notifications/toast`](/docs/reference/notifications/toast).
