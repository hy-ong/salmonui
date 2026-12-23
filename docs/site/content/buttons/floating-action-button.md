---
title: Floating Action Button
description: The floating action button as a floating Button positioned by CSS in nine logical positions, groups of floating buttons opened by click or hover, and a back-to-top button.
category: Recipes
order: 60
demos: [floating-action-button, floating-button-group]
---

`<Button floating>` is the floating action button: circular,
elevated, `position: fixed`, with no JavaScript positioning. `shape="rounded"`
gives the square form.

```tsx
<Button floating iconOnly aria-label="Compose" iconStart={<PencilIcon />} />
```

- `floating` is `true` (`'bottomEnd'`) or one of `'topStart'`, `'topCenter'`,
  `'topEnd'`, `'middleStart'`, `'middleCenter'`, `'middleEnd'`,
  `'bottomStart'`, `'bottomCenter'`, `'bottomEnd'`. The positions are
  logical: `End` is the right edge in LTR and the left edge in RTL.
- `floatingScope="parent"` uses `position: absolute` inside the nearest
  positioned ancestor; the default is `'viewport'`.
- A floating button defaults to `tone="primary"`; `tone` and `variant` apply as on any button.
- Hide it with the native `hidden` attribute or conditional rendering;
move it with `className` or `style` logical insets such as
  `insetBlockEnd`.
- `badge` puts a count or a dot on the corner. For a tooltip, wrap the button in
  a [Tooltip](/docs/layout/tooltip).
- Icon-only FABs need a name like any icon-only button; an icon plus text
  uses `children` with `iconStart`. Enter / Space activate
  and Tab moves focus natively. `repeat`, toggling and the other
  Button members apply unchanged.

<!-- demo: floating-action-button -->

## Groups

```tsx
import { BackToTop, FloatingButtonGroup } from '@salmonui/buttons/floating-button';
import '@salmonui/buttons/floating-button/styles.css';

<FloatingButtonGroup aria-label="Actions" trigger="hover">
  <Button iconOnly aria-label="Edit" iconStart={<PencilIcon />} />
  <Button iconOnly aria-label="Share" iconStart={<ShareIcon />} />
  <BackToTop />
</FloatingButtonGroup>;
```

- Without `trigger` the buttons are always shown, as a stack. `trigger="click"`
  adds a button that shows and hides them; `trigger="hover"` also shows them
  while the mouse is over the group. The keyboard and touch use the trigger in
  both. Escape and a press outside close the group.
- `open` / `defaultOpen` / `onOpenChange(open, { reason, source })`; reasons are
  `trigger`, `hover`, `leave`, `escape` and `outside`.
- `floating` and `floatingScope` place the group; `direction` is `'up'`,
  `'down'`, `'start'` or `'end'` (default away from the nearest block edge).
- `icon` and `closeIcon` are the trigger's icons; `variant`, `tone`, `size`,
  `shape` and `disabled` are the defaults of every button.

## Back to top

`BackToTop` is a floating button that shows once the window, or the `target`
element (a ref), has scrolled `threshold` px (default 400), and scrolls it
back to the top. It takes the `Button` props; its name is the
`backToTop.label` text of the nearest `LocaleProvider`, else "Back to top". It
renders nothing on the server.

`showProgress` (default `false`) draws a ring along the button edge that fills
clockwise from 12 o'clock with the scroll position of the same scroller. The
ring is decorative, and its styles are in `floating-button/styles.css`. It
updates on scroll, so a change of the content height shows on the next scroll.

<!-- demo: floating-button-group -->

## Positioning

No method is needed to refresh the position: CSS positioning follows layout
changes on its own.
