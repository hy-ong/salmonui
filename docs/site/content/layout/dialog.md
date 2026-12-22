---
title: Dialog
description: Modal and modeless dialogs on the native dialog element, with trigger and close parts, cancellable dismissal, placement and position, sizes, full-screen sheets and opt-in drag and resize loaded on demand.
category: Overlays
order: 10
demos: [dialog, dialog-actions, dialog-confirm, dialog-options, dialog-draggable, drawer, drawer-options, drawer-tabs-fill]
---

`Dialog` is the native `<dialog>` element opened with `showModal()` (or
`show()` for a modeless dialog). The platform provides the top layer, the
`::backdrop`, the inert background and Tab containment; Salmon UI adds the
open state, labelling, dismissal rules, placement and optional drag and
resize. It lives in `@salmonui/overlays/dialog` with
[AlertDialog](/docs/layout/alert-dialog); [Drawer](#drawer) shares its core from
`@salmonui/overlays/drawer`.

```tsx
import { Dialog } from '@salmonui/overlays/dialog';
import { Button } from '@salmonui/buttons/button';
import '@salmonui/overlays/dialog/styles.css';
import '@salmonui/buttons/button/styles.css';

export function EditOrder() {
  return (
    <Dialog trigger={<Dialog.Trigger render={(p) => <Button {...p}>Edit</Button>} />}>
      <Dialog.Title>Edit order</Dialog.Title>
      <Dialog.Description>Changes are saved on submit.</Dialog.Description>
      <form method="dialog">
        <Dialog.Body>…fields…</Dialog.Body>
        <Dialog.Footer>
          <Button type="submit" value="delete" tone="danger" variant="ghost">Delete</Button>
          <Dialog.Spacer />
          <Dialog.Close render={(p) => <Button {...p} variant="outline" />}>Cancel</Dialog.Close>
          <Button type="submit" value="save" tone="primary">Save</Button>
        </Dialog.Footer>
      </form>
    </Dialog>
  );
}
```

<!-- demo: dialog -->

## Parts

| Part | Element | Notes |
| --- | --- | --- |
| `Dialog` | the open state and `<dialog class="salmon-dialog">` | `ref` is the `HTMLDialogElement` |
| `Dialog.Trigger` | `<button type="button">` | Pass it in `trigger` (it is rendered before the dialog with its context); `aria-haspopup="dialog"`, `aria-expanded`; `render` swaps the element |
| `Dialog.Title` | `<h2>` | Labels the dialog (`aria-labelledby`); the `title` prop is a shorthand; `endAdornment` puts content such as badges after the text |
| `Dialog.Description` | `<p>` | Describes the dialog (`aria-describedby`) |
| `Dialog.Body` | `<div>` | The scrolling region |
| `Dialog.Footer` | `<div>` | The action row: put `Button` elements here; they sit at the end |
| `Dialog.Spacer` | `<div aria-hidden>` | Flexible space in `Dialog.Footer`: the actions before it stay at the start, the ones after it go to the end |
| `Dialog.Close` | `<button type="button">` | Closes with `reason: 'close'` |

Every part is also exported flat (`DialogTrigger`, `DialogTitle`, ...).

`Dialog.Title` takes `endAdornment` for status next to the title, such as
an "Unsaved" badge: it sits after the text, spaced from it by `--salmon-space-3` and between
its items by `--salmon-space-2`, and centered on the text line. A title too
long for its line still wraps, and the adornment moves below it. The
adornment is part of the heading, so it is read in the dialog's name.

```tsx
<Dialog.Title endAdornment={<><Badge tone="info">v3</Badge>{dirty ? <Badge tone="warning">Unsaved</Badge> : null}</>}>
  Edit order
</Dialog.Title>
```

Compose footer buttons in `Dialog.Footer` with `Button`, as above, when
they need their own handlers or layout; `Dialog.Close` wraps a cancel
button. For a confirm and cancel pair, use the
[built-in actions](#built-in-actions). The application holds refs to its
own footer buttons and measures the dialog through `ref` with
`getBoundingClientRect()`, or reads `onResizeEnd`.

## Built-in actions

`Dialog` renders a Cancel and a confirm button after its children when
any of `onConfirm`, `confirmLabel`, `cancelLabel`, `confirmLoading`,
`confirmProps`, `cancelProps` or `footer` is given. `onCancel` alone adds
no buttons. `Drawer` has none of these props.

```tsx
<Dialog title="Publish the price list?" trigger={<Dialog.Trigger>Publish</Dialog.Trigger>} confirmLabel="Publish" onConfirm={() => api.publish()}>
  <Dialog.Body>All branches see the new prices.</Dialog.Body>
</Dialog>
```

| Prop | Effect |
| --- | --- |
| `confirmLabel` / `cancelLabel` | Labels, default `localeText.ok` ("OK") and `localeText.cancel` ("Cancel") of the `alertDialog` family; `null` renders no such button |
| `onConfirm` | The confirm button was pressed; the dialog then asks to close with the reason `'confirm'` |
| `onCancel` | The dialog was cancelled: the Cancel button, the close button, `Dialog.Close`, Escape or a backdrop press. Called after `onOpenChange`, not if that prevented the event |
| `confirmLoading` | Shows the confirm button as loading |
| `confirmProps` / `cancelProps` | Button props of each button. With `confirmProps={{ type: 'submit', form }}` the button only submits that form and `onConfirm` is not called |
| `footer` | Replaces the action row: content, `(actions, { ConfirmButton, CancelButton }) => content`, or `null` for no row |

When `onConfirm` returns a promise, the confirm button shows its loading
state, Cancel is disabled and the dialog ignores Escape, backdrop presses,
the close button and `Dialog.Close` until it settles. Fulfilled, the
dialog closes; rejected, it stays open with the `Error` message (else
`localeText.error`) above the actions.

<!-- demo: dialog-actions -->

To ask from code without rendering a dialog, use
[`dialog.confirm()`](/docs/layout/alert-dialog#usedialogs-handles-and-dialog)
under a `DialogProvider`.

<!-- demo: dialog-confirm -->

## Loading

`loading` shows a skeleton in place of the `Dialog.Body` content
(`aria-busy` on the body) and hides `Dialog.Footer` and the built-in
actions. The body's children are not mounted meanwhile. Content outside
`Dialog.Body`, the title and the close button stay.

## Open state and dismissal

- `open` / `defaultOpen` / `onOpenChange(open, event)`. `event.reason` is
  `'trigger' | 'close' | 'closeButton' | 'escape' | 'outside' | 'submit'`
  (the built-in actions and AlertDialog add `'confirm'` and `'cancel'`);
  `event.source` is
  `'pointer'`, `'keyboard'`, `'touch'` or `'api'`. `event.preventDefault()` keeps an uncontrolled dialog as it is,
  which cancels an open or a close. A controlled dialog vetoes by not
  updating `open`.
- `dismissible` (default `true`): Escape and a backdrop press close the
  dialog; `false` turns both off. In the object form
  (`{ escape, outside }`) a key left out is on. A form that a backdrop
  press must not close takes `dismissible={{ outside: false }}`.
  `onOverlayPress` reports backdrop presses either way.
- A `<form method="dialog">` inside closes the dialog with
  `reason: 'submit'` and its submitter's `returnValue`.
- `closeButton` (default `true`) is the close button in the top end
  corner; `dismissible={false}` does not remove it. Its label is
  `localeText.close` (default "Close") and `closeIcon` replaces its icon.
  It comes last in the DOM; without a title it overlaps the top end
  corner of the content.
- `backdrop` of a modal dialog: dimmed by default, `'blur'` also blurs
  the page, `false` is transparent (the page stays inert).
- `renderContent(content)` wraps or replaces everything inside the
  `<dialog>`: the title, the children, the built-in actions and the close
  button. A wrapper element must stay a flex column or use
  `display: contents`, otherwise `Dialog.Body` does not scroll.
- `onAfterOpen` fires after the open transition, `onAfterClose` after the
  dialog closed. Mounting and unmounting the dialog is its lifecycle; there
  are no create or destroy events.

## Focus

On open, focus moves to `initialFocus` (a ref), else to the element with
`data-autofocus`, else to the first focusable element (the platform
default). The close button is last, so the first control of the content
gets focus before it. On close focus returns to the element that opened the dialog
(`returnFocus={false}` keeps it where it is). A modal dialog keeps Tab
inside; a modeless dialog (`modal={false}`) keeps the page's Tab order, and
Escape closes it from inside.

## Popups inside a dialog

A modal dialog makes the rest of the page inert, so Select, Combobox,
TreeSelect, the date and time pickers, menus, Tooltip, Popover, Mention and
ColorPicker opened inside a modal `Dialog` or `Drawer` render inside the
`<dialog>` element and stack above it in the top layer: they stay clickable
and keep their placement, flip and shift against the viewport.
Escape closes the open popup first and the dialog on the next press; a
press on the backdrop while a popup is open only closes the popup. An
explicit `container` prop on a popup still wins. Toasts are not anchored and
stay in the page: while a modal dialog is open they are announced but cannot
be operated until it closes.

## Where a modal dialog renders

A modal `Dialog`, `Drawer` or `AlertDialog` (without `keepMounted`) renders
in the nearest ancestor with a `dir` attribute or the nearest
`ThemeProvider` scope, else in the body, not where it is written: a form
inside never nests in a page form around it, and theme variables and
direction still apply. Submit and reset events of a form inside stop at the
`<dialog>`, so they never reach a form handler around its place; an own
`onSubmit` or `onReset` on the dialog replaces that. Context still flows
from where the dialog is written. On the server and during hydration it
renders in place (see [SSR](#ssr)) and moves once hydrated. `keepMounted`
dialogs and modeless dialogs without `container` render in place.

## Placement, position and size

- `placement`: `'center'` (default) or `'top'`. Centering is CSS, so the
  position never needs refreshing. A Dialog stays 16px clear of the bottom
  of the screen: at `'center'` it is at most the screen height less 32px
  (16px above and below); at `'top'` it sits 48px from the top and is at
  most the screen height less 64px. A contained modeless Dialog keeps the
  same top margin inside its container, and a full-screen one has none.
- `position` / `defaultPosition` / `onPositionChange` (`{ x, y }`, `x` along
  the inline axis, mirrored in RTL) offset the dialog from its placement.
- `width`, `height`, `minHeight`: numbers (px) or CSS lengths.
- `fullScreen`: `true`, or `'mobile'` to fill the screen below 640 px (the
  Data Grid adaptive sheet rule).
  A full-screen dialog pads its content by the safe-area insets
  (`env(safe-area-inset-*)`) on every edge, and moves the close button in
  with them, so a page with `viewport-fit=cover` keeps it clear of a notch
  or home indicator; without `viewport-fit=cover` the insets are 0.
- Modal dialogs live in the top layer, which the browser stacks above the
  whole page in opening order, so there is no z-index setting.
- A modal dialog cannot be confined to a target element: the
  platform makes the whole page inert, so a modal limited to one region
  would still block the rest. A modeless dialog (`modal={false}`) accepts
  `container` and is rendered and positioned inside that element (mounted
  after hydration); for a panel-local modal, render the content inline in
  the panel instead.

<!-- demo: dialog-options -->

## Drag and resize

`draggable` moves the dialog by its title (`dragHandle`: another selector);
`resizable` adds a bottom-end handle (`true`) or the given logical edges
(`['bottomEnd', 'end', 'top', ...]`). Their code is a separate chunk loaded
the first time either prop is true, so dialogs that never move pay nothing.

- During a drag the dialog's position variables are written once per
  animation frame; React renders only when the drag ends. `onMoveStart`,
  `onMove` (per frame, not for React state) and `onMoveEnd({ x, y })`;
  `onResizeStart`, `onResize` and `onResizeEnd({ width, height })`.
- Escape during a pointer drag cancels it.
- Keyboard: the drag handle and resize handles
  are focusable; arrow keys move or resize by 10 px (Shift: 50 px) and a
  polite live region announces the result (`localeText.moved`,
  `localeText.resized`). Each resize handle is named by
  `localeText.resizeEdge(edge)`, by default `localeText.resize` and the
  edge in words ("Resize (bottom end)").
- In RTL, horizontal drags and arrow keys follow the reading direction.

<!-- demo: dialog-draggable -->

Persist position and size by storing what `onPositionChange` and
`onResizeEnd` report and passing them back as `position` and
`width` / `height`. There is no built-in persistence:
`localStorage` is not readable on the server, so a restored position would
not hydrate. Content is `ReactNode`; HTML strings are not parsed, so there
is nothing to sanitize. Dialogs have one fade transition, off
under `prefers-reduced-motion`, rather than a set of animation effects:
more effects would add bytes to every dialog; restyle the
transition with CSS on `.salmon-dialog` if needed.

## SSR

A closed dialog renders only its trigger. `keepMounted` renders the closed
`<dialog>` too (content in the HTML). A modal `defaultOpen` dialog renders
`<dialog>` without `open` and calls `showModal()` after hydration; a
modeless one renders `<dialog open>`, visible without JavaScript.

## Drawer


`Drawer` is a dialog docked to an edge: navigation on a phone, a filter
panel, a details pane. It shares the dialog host and parts of Dialog and
most of its props (not drag, position, placement or the built-in
actions). It lives in its own subpath, `@salmonui/overlays/drawer`, with its
own stylesheet (the dialog core plus the drawer rules; it does not load
AlertDialog or Button). The Navigation category's Sidebar overlay mode
renders the same drawer core without importing `@salmonui/overlays`, and
needs this stylesheet too.

```tsx
import { Drawer } from '@salmonui/overlays/drawer';
import '@salmonui/overlays/drawer/styles.css';

<Drawer trigger={<Drawer.Trigger aria-label="Menu">☰</Drawer.Trigger>} side="start" size={280} title="Navigation">
  <Drawer.Body>…links…</Drawer.Body>
</Drawer>;
```

<!-- demo: drawer -->

| Prop | Values | Default |
| --- | --- | --- |
| `side` | `'start' \| 'end' \| 'top' \| 'bottom'` (`start` / `end` follow `dir`) | `'end'` |
| `size` | inline size for start / end, block size for top / bottom: `'default'` (320 px), `'large'` (736 px), a number in px or a CSS length; never wider or taller than the screen | `'default'` |
| `fullScreen` | `true` fills the screen whatever `side` and `size` are; `'mobile'` only below 640 px, as Dialog; all four edges get the safe-area padding and the panel still slides in from `side` | `false` |
| `modal` | `true`: backdrop, inert page, focus containment; `false`: no backdrop | `true` |
| `dismissible` | Escape and backdrop press | `true` (both) |
| `extra` | actions at the end of the title row; use it with the `title` prop | none |
| `resizable` | resize by dragging the inner edge or with its arrow keys (lazy chunk) | `false` |
| `minSize` / `maxSize` | limits in px while resizing | 120 / the screen |
| `onResizeStart` / `onResize` / `onResizeEnd` | `onResize(size)` runs per animation frame (not for React state); `onResizeEnd(size)` once, in px | none |
| `push` | how far this drawer moves inward while a drawer inside it is open: px or a CSS length, `true` for 180 px, `false` to stay | `true` |

`open` / `defaultOpen` / `onOpenChange(open, event)`, `closeButton`,
`initialFocus`, `returnFocus`, `keepMounted`, `onAfterOpen` /
`onAfterClose` and the parts (`Drawer.Title`, `Drawer.Body`,
`Drawer.Footer`, `Drawer.Spacer`, `Drawer.Close`, `Drawer.Trigger`) behave as in Dialog.
The panel slides in from its edge (off under `prefers-reduced-motion`);
the hooks are `.salmon-drawer[data-side]`. A drawer pads the edges that touch the screen
by the safe-area insets, as a full-screen dialog does (in RTL the inline
start and end follow `dir`).

<!-- demo: drawer-options -->

## A table filling a tab

Body has the height the title and footer leave, and scrolls what is taller.
A Data Grid that should take that height instead (its pager at the bottom,
its rows scrolling inside) goes in with `height="100%"`. Inside Tabs, mark
its panel `fill`: while that panel is selected Tabs takes Body's height and
the panel the rest; other panels keep their content height and Body scrolls
them.

```tsx
<Drawer side="end" size={720} title="Locker A-12" open={open} onOpenChange={setOpen}>
  <Drawer.Body>
    <Tabs defaultValue="history">
      <TabList aria-label="Locker A-12">
        <Tab value="details">Details</Tab>
        <Tab value="history">History</Tab>
      </TabList>
      <TabPanel value="details">…fields…</TabPanel>
      <TabPanel value="history" fill>
        <DataGrid data={changes} columns={columns} height="100%" paging={{ pageSize: 25 }} />
      </TabPanel>
    </Tabs>
  </Drawer.Body>
  <Drawer.Footer>…</Drawer.Footer>
</Drawer>
```

A Drawer has the screen's height, and the table fills it. A Dialog without
a `height` sizes to its content, up to its maximum (the screen height less
32px, or 64px with `placement="top"`): with
few rows it stays at its content height and the table is as tall as its
rows; with more it grows to that maximum, then the rows scroll inside the
table and its pager stays at the bottom, above the footer, while Body does
not scroll. So the same content works in a Drawer on a phone and a Dialog
on a desktop. Give the Dialog a `height` (`height="80dvh"`) when the table
should fill a fixed area whatever its row count. The same applies to a
Data Grid at `height="100%"` placed directly in Body.

<!-- demo: drawer-tabs-fill -->

API reference: [`@salmonui/overlays/dialog`](/docs/reference/overlays/dialog) and
[`@salmonui/overlays/drawer`](/docs/reference/overlays/drawer).

## Bundle

The initial `@salmonui/overlays/dialog` JavaScript (Dialog, AlertDialog,
DialogProvider, without the `Button` AlertDialog composes) is 6.97 KB gzip;
the lazy chunks 2.21 KB; the stylesheet 4.48 KB including the
Button rules. `@salmonui/overlays/drawer` is 5.34 KB (no drag chunk) and
2.23 KB (measured 2026-12-22 with `bundle:check`).
