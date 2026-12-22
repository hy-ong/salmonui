import type { DialogProps } from '@salmonui/core/internal/dialog-core/Dialog';

/** The `dismissible` prop of Dialog and Drawer for the dialog core: Escape and backdrop presses close unless turned off. */
export function dismissal(value: DialogProps['dismissible']): { readonly escape: boolean; readonly outside: boolean } {
  const d = typeof value === 'object' ? value : { escape: value, outside: value };
  return { escape: d.escape !== false, outside: d.outside !== false };
}
