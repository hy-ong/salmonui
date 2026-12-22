'use client';

// Dialog: the dialog core with the lazy drag and resize
// chunk and the optional built-in confirm and cancel buttons. Kept out of
// `dialog-core/`, which has no Button and no chunk of its own.

import type { ReactElement, ReactNode } from 'react';
import { DialogRoot, PARTS, useOpenRequest, type DialogParts, type DialogProps as CoreDialogProps, type RootProps } from '@salmonui/core/internal/dialog-core/Dialog';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { useAsyncConfirm, type AlertDialogLocaleText } from '../internal/confirm.js';
import { dismissal } from '../internal/dismissal.js';
import { DialogActions, type DialogActionProps } from './actions.js';

const loadDrag = (): Promise<typeof import('@salmonui/core/internal/dialog-core/drag')> => import('@salmonui/core/internal/dialog-core/drag');

/** @internal The dialog core of `Dialog` and `AlertDialog`: the lazy drag and resize chunk and the `dialog` family's text. */
export function DialogBase(props: RootProps): ReactElement {
  // One `dialog` family for Dialog, AlertDialog and Drawer (the close button, drag and resize text).
  const localeText = useLocaleText('dialog', props.localeText);
  return <DialogRoot {...props} localeText={localeText} loadDrag={loadDrag} />;
}

/**
 * The built-in action row shows when `onConfirm`, `confirmLabel`,
 * `cancelLabel`, `confirmLoading`, `confirmProps`, `cancelProps` or `footer`
 * is given; compose `Dialog.Footer` yourself otherwise.
 */
export interface DialogProps extends CoreDialogProps, DialogActionProps {
  /** Cancel button label. Default `localeText.cancel` of the `alertDialog` family (`"Cancel"`); `null` renders no cancel button. */
  readonly cancelLabel?: ReactNode;
  /**
   * The confirm button was pressed; the dialog then asks to close with the
   * reason `'confirm'`. A returned promise keeps it open until it fulfills,
   * with a loading confirm button; a rejection shows its `Error` message
   * above the actions.
   */
  readonly onConfirm?: (() => unknown) | undefined;
  /** The dialog was cancelled: the cancel button, the close button, `Dialog.Close`, Escape or a backdrop press. Called after `onOpenChange`. */
  readonly onCancel?: (() => void) | undefined;
}

/** Dialog root: the open state, the trigger and the `<dialog>` (`.salmon-dialog`). */
export function Dialog(props: DialogProps): ReactElement {
  const { confirmLabel, cancelLabel, onConfirm, onCancel, confirmLoading, confirmProps, cancelProps, footer, closeButton = true, dismissible, children, ...rest } = props;
  const text = useLocaleText<AlertDialogLocaleText>('alertDialog', undefined);
  const action = useAsyncConfirm(text?.error);
  const [open, request] = useOpenRequest({
    ...props,
    onOpenChange: (next, event) => {
      props.onOpenChange?.(next, event);
      const { reason } = event;
      if (!next && !event.defaultPrevented && reason !== 'confirm' && reason !== 'submit' && reason !== 'trigger') onCancel?.();
    },
  });
  const actions = footer !== undefined || !!onConfirm || confirmLabel !== undefined || cancelLabel !== undefined || confirmLoading !== undefined || !!confirmProps || !!cancelProps;
  return (
    <DialogBase
      {...rest}
      kind="dialog"
      open={open}
      closeButton={closeButton}
      dismissible={dismissal(dismissible)}
      onOpenChange={(next, event) => {
        // The root stays controlled by this component. A pending confirm ignores every way to close.
        event.preventDefault();
        if (action.busy) return;
        action.reset();
        request(next, event.reason, event.source, event.returnValue);
      }}
    >
      {children}
      {actions ? (
        <DialogActions
          footer={footer}
          value={{
            confirmLabel: confirmLabel === undefined ? (text?.ok ?? 'OK') : confirmLabel,
            cancelLabel: cancelLabel === undefined ? (text?.cancel ?? 'Cancel') : cancelLabel,
            confirmLoading,
            confirmProps,
            cancelProps,
            tone: 'primary',
            loadingLabel: text?.loading,
            busy: action.busy,
            error: action.error,
            reset: action.reset,
            confirm: () => action.run(() => onConfirm?.(), () => request(false, 'confirm', 'api')),
            cancel: () => (action.reset(), request(false, 'cancel', 'api')),
          }}
        />
      ) : null}
    </DialogBase>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace
export declare namespace Dialog {
  export const Trigger: DialogParts['Trigger'];
  export const Close: DialogParts['Close'];
  export const Title: DialogParts['Title'];
  export const Description: DialogParts['Description'];
  export const Body: DialogParts['Body'];
  export const Footer: DialogParts['Footer'];
  export const Spacer: DialogParts['Spacer'];
}
Object.assign(Dialog, PARTS);
