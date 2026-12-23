---
title: App Provider
description: One element near the root that mounts the toast region and the dialog queue of an application, for toast, useConfirm, useAlert, useDialogs and dialog.
category: Overlays
order: 12
---

`AppProvider` renders a [`Toaster`](/docs/notifications/toast) and a
[`DialogProvider`](/docs/layout/alert-dialog) around its children. Render it
once, near the root.

```sh
npm install @salmonui/overlays @salmonui/notifications @salmonui/core
```

```tsx
import { AppProvider } from '@salmonui/overlays/app';
import '@salmonui/overlays/app/styles.css';

<AppProvider>
  <Orders />
</AppProvider>;
```

Below it, toasts and dialogs open from any component:

```tsx
import { Button } from '@salmonui/buttons/button';
import { toast } from '@salmonui/notifications/toast';
import { useConfirm } from '@salmonui/overlays/dialog';

export function DeleteOrder({ id }: { id: string }) {
  const confirm = useConfirm();
  return (
    <Button
      onClick={async () => {
        if (!(await confirm({ title: 'Delete order?', tone: 'danger' }))) return;
        await api.delete(id);
        toast.success('Order deleted');
      }}
    >
      Delete
    </Button>
  );
}
```

- `toaster`: props of the `Toaster`, for example
  `{ placement: 'topEnd', max: 3 }`.
- `dialogs`: props of the `DialogProvider`, for example `{ max: 2 }`.

`@salmonui/notifications` is an optional peer dependency of
`@salmonui/overlays`: only this entry needs it.
`@salmonui/overlays/app/styles.css` carries the rules of the toasts and the
dialogs.

`AppProvider` sets no defaults of the components: put it inside a
[`ConfigProvider`](/docs/data-grid/config-provider),
[`LocaleProvider`](/docs/data-grid/locale-provider) or
[`ThemeProvider`](/docs/data-grid/appearance) for those.

API reference: [`@salmonui/overlays/app`](/docs/reference/overlays/app).
