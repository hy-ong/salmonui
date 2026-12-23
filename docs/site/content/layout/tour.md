---
title: Tour
description: A step-by-step guide over the elements of a page, with a mask around the target, placements, controlled state, custom buttons and indicators, and keyboard support.
category: Overlays
order: 40
demos: [tour, tour-options]
---

`Tour` walks the user through a page, one step at a time, in a panel
(`role="dialog"`) that points at an element. It has no trigger: your code opens
it. It renders nothing while closed, and nothing on the server.

```tsx
import { useRef, useState } from 'react';
import { Button } from '@salmonui/buttons/button';
import { Tour } from '@salmonui/overlays/tour';
import '@salmonui/overlays/tour/styles.css';
import '@salmonui/buttons/button/styles.css';

export function Orders() {
  const create = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Start tour</Button>
      <Button ref={create}>New order</Button>
      <Tour open={open} onOpenChange={setOpen} steps={[{ target: create, title: 'New order', description: 'Create an order.' }]} />
    </>
  );
}
```

<!-- demo: tour -->

## Steps and targets

Each entry of `steps` has a `title`, a `description`, an optional `cover` (an
image or video above the title) and a `target`: an element, a ref, or a function
that returns the element. A step without a target is centered on the screen.
With no steps nothing is shown.

A step can set its own `placement`, `arrow`, `mask`, `gap`, `tone`,
`closeButton`, `closeIcon`, `targetInteraction`, `scrollIntoView`, `className`
and `style`.

## Placement and arrow

`placement` is one of the twelve logical placements of
[Popover](/docs/layout/popover) (default `'bottom'`), or `'center'` to put the
panel over the middle of the target. The panel flips and shifts to stay on the
screen. `arrow` (default `true`) points at the target; a centered panel has
none.

## Mask and gap

The mask (default `true`) darkens the page around a hole at the target and takes
the presses outside it. It follows the target on scroll and resize.
`mask={false}` removes it and leaves the presses on the page. An object,
`{ color, className, style }`, styles it.

`gap` sets the hole: `offset` is the space around the target, one number or
`[inline, block]` (default 6 px), and `radius` its corner radius (default the
theme's `md` radius).

## Using the target

`targetInteraction` (default `true`) lets the user use the target through the
hole. With `false` the mask covers its presses too.

## Open state and step

`open` / `defaultOpen` / `onOpenChange(open, event)` controls the tour.
`defaultOpen` applies after hydration. `event` is frozen: `{ reason, step }`,
where `reason` is `'finish'` (the last step was confirmed), `'close'` (the close
button) or `'escape'`, and `step` is the index the tour closed on.
`onFinish` runs before `onOpenChange` reports `'finish'`. Presses outside the
panel do not close the tour.

`step` / `defaultStep` / `onStepChange(step)` controls the step shown, from 0.
Uncontrolled, every opening starts at `defaultStep`. A controlled `step` keeps
its value after closing, so set it when you open the tour again.

<!-- demo: tour-options -->

## Buttons

The footer has a previous button (from the second step) and a next button, which
reads `Done` on the last step. A step's `previousButton` and `nextButton` take
[Button](/docs/reference/buttons/button) props; `children` is the label.
Call `event.preventDefault()` in `onClick` to stay on the step:

```tsx
<Tour
  steps={[
    {
      title: 'Terms',
      nextButton: {
        children: 'Continue',
        onClick: (event) => {
          if (!accepted) event.preventDefault();
        },
      },
    },
  ]}
/>
```

The arrow keys press the same buttons, so `onClick` runs for them too and a
disabled button keeps the step.

`renderActions(defaultActions, { step, count })` replaces the buttons;
`defaultActions` are the built-in ones. Without them the arrow keys change the
step directly. `closeButton={false}` hides the close
button and `closeIcon` replaces its icon.

## Indicators

A tour of two or more steps shows one dot per step.
`renderIndicators({ step, count })` replaces the dots, for example with `2 / 3`.

## Tone

`tone` is `'neutral'` (default) or `'primary'`, which fills the panel with the
primary color.

## Keyboard and focus

- Focus moves to the panel when the tour opens and returns when it closes. If
  the focused button is gone after a step change, the panel takes focus again.
- Escape closes the tour. The left and right arrow keys move between steps,
  mirrored in right-to-left. They do not finish the tour, and fields, media
  players and other widgets in the content keep their own arrow keys.
- `keyboard={false}` turns off both Escape and the arrow keys.
- With a mask, Tab stays in the panel and, with `targetInteraction`, the target.
  The panel has `aria-modal` when the page behind it cannot be used: a mask, and
  no target or `targetInteraction={false}`.
- The title labels the dialog, the description describes it, and changes to the
  step text are announced politely.

## Scrolling

`scrollIntoView` (default `true`) scrolls the target into view when its step
shows: a target off the screen goes to the middle, a visible one stays where it
is. `false` turns it off; a `ScrollIntoViewOptions` object is passed to the
target's `scrollIntoView()`.

The user cannot scroll the page while the tour is open, with or without a mask;
scroll boxes in the panel and the target still scroll, also by touch.
`lockScroll={false}` lets them. With a `container` other than `document.body`
the page scrolls unless you set `lockScroll`.

## Localization

The button texts and the close label come from `localeText`
(`previous`, `next`, `finish`, `close`), on the Tour or for every Tour through
the `tour` family of [LocaleProvider](/docs/data-grid/locale-provider):

```tsx
<Tour steps={steps} localeText={{ next: 'Continue', finish: 'Got it' }} />
```

## Styling

`className` and `style` reach the panel, `.salmon-tour` (`data-tone`,
`data-side`, `data-centered`). Inside it are `.salmon-tour-content`,
`.salmon-tour-close`, `.salmon-tour-body`, `.salmon-tour-cover`,
`.salmon-tour-title`, `.salmon-tour-description`, `.salmon-tour-footer`,
`.salmon-tour-indicators`, `.salmon-tour-indicator` (`data-current`),
`.salmon-tour-actions` and `.salmon-tour-arrow`. The mask is
`.salmon-tour-mask` with `.salmon-tour-hole`.

The panel is portaled into `container`, by default the open modal dialog or
`ThemeProvider` scope the Tour is in, else `document.body`.

API reference: [`@salmonui/overlays/tour`](/docs/reference/overlays/tour).
