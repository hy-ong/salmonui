---
title: Popconfirm
description: A confirm or cancel question in a popover next to its trigger, with async confirmation, button props and the placements and triggers of Popover.
category: Overlays
order: 31
demos: [popconfirm]
---

`Popconfirm` asks for a confirmation next to the element that needs it,
without blocking the page. For a question that must be answered first, use
[AlertDialog](/docs/layout/alert-dialog). It lives in
`@salmonui/overlays/popconfirm`; its stylesheet carries the
[Popover](/docs/layout/popover) and Button rules.

```tsx
import { Popconfirm } from '@salmonui/overlays/popconfirm';
import { Button } from '@salmonui/buttons/button';
import '@salmonui/overlays/popconfirm/styles.css';

<Popconfirm title="Delete order?" description="This cannot be undone." tone="danger" confirmLabel="Delete" onConfirm={() => api.delete(id)}>
  <Button tone="danger">Delete</Button>
</Popconfirm>;
```

<!-- demo: popconfirm -->

The child is the trigger: one element that takes focus.

| Prop | Values | Default |
| --- | --- | --- |
| `title`, `description` | the question and its details | `title` is required |
| `icon` | replaces the warning icon; `false` hides it | warning |
| `tone` | `'primary' \| 'danger'`, the confirm button | `'primary'` |
| `confirmLabel`, `cancelLabel` | button labels | `localeText.ok`, `localeText.cancel` ("OK", "Cancel") |
| `onConfirm` | may return a promise | none |
| `onCancel` | the cancel button was pressed | none |
| `showCancel` | renders the cancel button | `true` |
| `confirmProps`, `cancelProps` | Button props of each button | none |
| `disabled` | never opens | `false` |
| `open`, `defaultOpen`, `onOpenChange(open, event)` | the open state; `event.reason` is one of Popover's, `'confirm'` or `'cancel'` | closed |
| `placement`, `arrow`, `offset` | as in Popover | `'top'`, `true`, 8 px |
| `trigger`, `delay`, `closeDelay` | as in Popover | `'click'`, 100, 100 |

While a promise from `onConfirm` is pending, the confirm button shows its
loading state, Cancel is disabled and nothing else closes the panel.
Fulfilled, it closes; rejected, it stays open with the `Error` message
(else `localeText.error`) in a `role="alert"` region. The strings are the
`alertDialog` family of a `LocaleProvider`.

## Accessibility

The panel is a non-modal `role="alertdialog"`, labelled by the title and
described by the description. Focus moves to Cancel (to the confirm button
with `showCancel={false}`) and returns to the trigger on close. Escape, a
press outside and focus leaving close it.

API reference: [`@salmonui/overlays/popconfirm`](/docs/reference/overlays/popconfirm).
