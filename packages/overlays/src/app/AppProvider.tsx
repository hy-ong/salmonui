'use client';

// AppProvider: the toast region and the dialog queue of an application in one
// element. The only module of the package that needs @salmonui/notifications.

import type { ReactElement, ReactNode } from 'react';
import { Toaster, type ToasterProps } from '@salmonui/notifications/toast';
import { DialogProvider, type DialogProviderProps } from '../dialog/AlertDialog.js';

export interface AppProviderProps {
  readonly children?: ReactNode;
  /** Props of the `Toaster`, for example `placement`. */
  readonly toaster?: Omit<ToasterProps, 'children'> | undefined;
  /** Props of the `DialogProvider`, for example `max`. */
  readonly dialogs?: Omit<DialogProviderProps, 'children'> | undefined;
}

/**
 * Mounts a `Toaster` and a `DialogProvider` around the application: `toast`,
 * `useToast()`, `useDialogs()`, `useConfirm()`, `useAlert()` and `dialog` work
 * below it. Render it once, near the root.
 */
export function AppProvider({ children, toaster, dialogs }: AppProviderProps): ReactElement {
  return (
    <Toaster {...toaster}>
      <DialogProvider {...dialogs}>{children}</DialogProvider>
    </Toaster>
  );
}
