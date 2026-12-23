'use client';

// The built-in confirm and cancel buttons of Dialog and AlertDialog, and the
// `footer` prop that rearranges them.

import { createContext, use, useEffect, type ComponentType, type ReactElement, type ReactNode } from 'react';
import { Button } from '@salmonui/buttons/button';
import { DialogFooter } from '@salmonui/core/internal/dialog-core/Dialog';
import type { ConfirmButtonProps } from '../internal/confirm.js';

/** The built-in buttons as components, for a `footer` function. They take no props (use `confirmProps` / `cancelProps`). */
export interface DialogFooterParts {
  readonly ConfirmButton: ComponentType;
  readonly CancelButton: ComponentType;
}

/** The `footer` prop: content of the action row, a function that receives the built-in buttons, or `null` for no action row. */
export type DialogFooterContent = ReactNode | ((actions: ReactNode, parts: DialogFooterParts) => ReactNode);

/** Props of the built-in buttons, shared by Dialog, AlertDialog and `useConfirm`. */
export interface DialogActionProps {
  /** Confirm button label. Default `localeText.ok` of the `alertDialog` family (`"OK"`); `null` renders no confirm button. */
  readonly confirmLabel?: ReactNode;
  /** Shows the confirm button as loading; a promise from `onConfirm` does it by itself. */
  readonly confirmLoading?: boolean | undefined;
  /** Button props of the confirm button. With `type: 'submit'` it only submits its form (`form`): `onConfirm` is not called. */
  readonly confirmProps?: ConfirmButtonProps | undefined;
  /** Button props of the cancel button. */
  readonly cancelProps?: ConfirmButtonProps | undefined;
  /** Replaces the action row: content, `(actions, { ConfirmButton, CancelButton }) => content`, or `null` for none. */
  readonly footer?: DialogFooterContent | undefined;
}

export interface ActionsValue extends Pick<DialogActionProps, 'confirmLabel' | 'confirmLoading' | 'confirmProps' | 'cancelProps'> {
  /** `null`: no cancel button. */
  readonly cancelLabel: ReactNode;
  readonly confirmIcon?: ReactNode;
  readonly cancelIcon?: ReactNode;
  readonly tone: 'primary' | 'danger';
  /** The confirm button submits the form around it instead of calling `confirm`. */
  readonly submit?: boolean | undefined;
  /** Initial focus on the cancel button, else the confirm button. */
  readonly autoFocus?: boolean | undefined;
  readonly loadingLabel: string | undefined;
  readonly busy: boolean;
  readonly error: string | undefined;
  /** Clears the error; called when the dialog content unmounts, so a dialog its parent closed opens without it. */
  readonly reset: () => void;
  readonly confirm: () => void;
  readonly cancel: () => void;
}

const ActionsContext = createContext<ActionsValue | null>(null);

function CancelButton(): ReactElement | null {
  const a = use(ActionsContext) as ActionsValue;
  const p = a.cancelProps;
  if (a.cancelLabel === null) return null;
  return (
    <Button
      variant="outline"
      data-autofocus={a.autoFocus ? '' : undefined}
      iconStart={a.cancelIcon}
      {...p}
      disabled={a.busy || (p?.disabled ?? false)}
      onClick={(event) => {
        p?.onClick?.(event);
        if (!event.defaultPrevented) a.cancel();
      }}
    >
      {a.cancelLabel}
    </Button>
  );
}

function ConfirmButton(): ReactElement | null {
  const a = use(ActionsContext) as ActionsValue;
  const p = a.confirmProps;
  if (a.confirmLabel === null) return null;
  const type = p?.type ?? (a.submit ? 'submit' : 'button');
  return (
    <Button
      tone={a.tone}
      iconStart={a.confirmIcon}
      loadingLabel={a.loadingLabel}
      data-autofocus={a.autoFocus && a.cancelLabel === null ? '' : undefined}
      disabled={false}
      {...p}
      type={type}
      loading={a.busy || a.confirmLoading || p?.loading}
      onClick={(event) => {
        p?.onClick?.(event);
        if (!event.defaultPrevented && type !== 'submit') a.confirm();
      }}
    >
      {a.confirmLabel}
    </Button>
  );
}

const PARTS: DialogFooterParts = { ConfirmButton, CancelButton };

/** The error of a rejected confirm, then the action row with the built-in buttons or `footer`. */
export function DialogActions({ footer, value }: { readonly footer: DialogFooterContent | undefined; readonly value: ActionsValue }): ReactElement {
  // `reset` only sets state: the first one is as good as the latest.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => value.reset, []);
  const actions = (
    <>
      <CancelButton />
      <ConfirmButton />
    </>
  );
  return (
    <ActionsContext value={value}>
      {value.error ? (
        <div className="salmon-alert-dialog-error" role="alert">
          {value.error}
        </div>
      ) : null}
      {footer === null || footer === false ? null : <DialogFooter>{typeof footer === 'function' ? footer(actions, PARTS) : (footer ?? actions)}</DialogFooter>}
    </ActionsContext>
  );
}
