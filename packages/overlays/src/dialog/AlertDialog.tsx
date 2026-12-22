'use client';

// AlertDialog, DialogProvider, useConfirm, useAlert (APG Alert and Message Dialogs). AlertDialog is
// the Dialog host with role="alertdialog", no backdrop dismissal and initial
// focus on the least destructive action. It composes `Button` (the Buttons
// family's public entry). The provider keeps its queue in its own state (one
// per provider instance); the module-level `dialog` functions reach it
// through a list of mounted providers that only effects and calls touch, so
// the server never writes it.

import { createContext, use, useLayoutEffect, useState, type FormEvent, type ReactElement, type ReactNode } from 'react';
import { DialogBody, DialogDescription, DialogTitle, useOpenRequest, type DialogProps } from '@salmonui/core/internal/dialog-core/Dialog';
import { DialogBase } from './Dialog.js';
import { DialogActions, type DialogActionProps } from './actions.js';
import { StatusIcon, useAsyncConfirm, type AlertDialogLocaleText, type ConfirmStatus } from '../internal/confirm.js';
import { useLocaleText } from '@salmonui/core/internal/locale';

export type { AlertDialogLocaleText };

export interface AlertDialogProps extends Omit<DialogProps, 'title' | 'dismissible' | 'trigger' | 'children' | 'localeText'>, DialogActionProps {
  readonly title: ReactNode;
  readonly description?: ReactNode;
  /** Form fields (a prompt): the body and actions become a `<form>`; submitting it (Enter or the confirm button) calls `onConfirm(formData)`. */
  readonly children?: ReactNode;
  readonly trigger?: ReactNode;
  /** Shows the icon of this meaning before the title. */
  readonly status?: ConfirmStatus | undefined;
  /** Replaces the `status` icon; `false` hides it. Decorative. */
  readonly icon?: ReactNode;
  /** Without a cancel label (and without `localeText.cancel` plus `onCancel`) the dialog is an alert with one action. */
  readonly cancelLabel?: ReactNode;
  readonly confirmIcon?: ReactNode;
  readonly cancelIcon?: ReactNode;
  /** `'danger'` styles the confirm button for destructive actions. */
  readonly tone?: 'primary' | 'danger' | undefined;
  /**
   * May return a promise: the confirm button shows its loading state and the
   * dialog stays open until it settles. While pending, Cancel is disabled and
   * Escape and the close button are ignored. A rejection keeps the dialog open
   * and shows the reason's `Error` message (else `localeText.error`) in a
   * `role="alert"` region above the actions; confirming again clears it.
   */
  readonly onConfirm?: ((formData: FormData | undefined) => unknown) | undefined;
  readonly onCancel?: (() => void) | undefined;
  /** Escape cancels. Default true. */
  readonly dismissible?: boolean | undefined;
  readonly localeText?: AlertDialogLocaleText | undefined;
}

/** A confirm, alert or prompt dialog (`role="alertdialog"`, `.salmon-dialog[data-kind="alert"]`). */
export function AlertDialog(props: AlertDialogProps): ReactElement {
  const { title, description, children, confirmLabel, cancelLabel, confirmIcon, cancelIcon, tone = 'primary', status, icon, confirmLoading, confirmProps, cancelProps, footer, onConfirm, onCancel, dismissible = true, localeText: ownText, ...rest } = props;
  const localeText = useLocaleText<AlertDialogLocaleText>('alertDialog', ownText);
  // The open triad straight from props; the root below overrides `open` and `onOpenChange`.
  const [open, request] = useOpenRequest(props);
  const action = useAsyncConfirm(localeText?.error);
  const hasCancel = cancelLabel === undefined ? onCancel !== undefined : cancelLabel !== null;
  const confirm = (data: FormData | undefined): void => action.run(() => onConfirm?.(data), () => request(false, 'confirm', 'api'));
  const glyph = icon ?? (status && <StatusIcon status={status} />);
  const actions = (
    <DialogActions
      footer={footer}
      value={{
        confirmLabel: confirmLabel === undefined ? (localeText?.ok ?? 'OK') : confirmLabel,
        cancelLabel: hasCancel ? (cancelLabel ?? localeText?.cancel ?? 'Cancel') : null,
        confirmLoading,
        confirmProps,
        cancelProps,
        confirmIcon,
        cancelIcon,
        tone,
        submit: !!children,
        autoFocus: true,
        loadingLabel: localeText?.loading,
        busy: action.busy,
        error: action.error,
        reset: action.reset,
        confirm: () => confirm(undefined),
        cancel: () => {
          onCancel?.();
          action.reset();
          request(false, 'cancel', 'api');
        },
      }}
    />
  );
  return (
    <DialogBase
      {...rest}
      kind="alert"
      open={open}
      dismissible={{ escape: dismissible, outside: false }}
      onOpenChange={(next, e) => {
        // Escape (and any other host request) is a cancel; the root stays controlled by this component.
        // A pending confirm ignores Escape and the close button.
        e.preventDefault();
        if (action.busy) return;
        action.reset();
        if (!next) onCancel?.();
        request(next, e.reason, e.source);
      }}
    >
      {glyph ? (
        <DialogTitle>
          <span className="salmon-alert-dialog-icon" data-status={status} aria-hidden="true">
            {glyph}
          </span>
          <span className="salmon-dialog-title-text">{title}</span>
        </DialogTitle>
      ) : (
        <DialogTitle>{title}</DialogTitle>
      )}
      {description === undefined ? null : <DialogDescription>{description}</DialogDescription>}
      {children ? (
        <form
          className="salmon-dialog-form"
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            confirm(new FormData(e.currentTarget));
          }}
        >
          <DialogBody>{children}</DialogBody>
          {actions}
        </form>
      ) : (
        actions
      )}
    </DialogBase>
  );
}

/** Options of `useConfirm()`, `useAlert()`, `useDialogs()` and `dialog`. */
export interface ConfirmOptions
  extends Pick<
    AlertDialogProps,
    | 'title'
    | 'description'
    | 'status'
    | 'icon'
    | 'confirmLabel'
    | 'cancelLabel'
    | 'tone'
    | 'confirmIcon'
    | 'cancelIcon'
    | 'confirmProps'
    | 'cancelProps'
    | 'footer'
    | 'closeButton'
    | 'dismissible'
    | 'backdrop'
    | 'placement'
    | 'width'
    | 'localeText'
    | 'className'
    | 'style'
  > {
  /** Aborting closes the dialog; the promise resolves `false` (confirm) or `undefined` (alert). */
  readonly signal?: AbortSignal | undefined;
  /**
   * Runs on confirm before the dialog closes. A returned promise keeps it open
   * with a loading confirm button until it settles: fulfilled, the call resolves
   * `true`; rejected, the error shows in the dialog (as on `AlertDialog`) and
   * Cancel still resolves `false`.
   */
  readonly onConfirm?: (() => unknown) | undefined;
  /** The user cancelled (the cancel button, Escape or the close button). */
  readonly onCancel?: (() => void) | undefined;
}

type EntryOptions = Omit<ConfirmOptions, 'signal'>;

/** Options `DialogHandle.update()` merges: every one but `signal`. */
export type DialogUpdate = Partial<EntryOptions> | ((current: EntryOptions) => Partial<EntryOptions>);

/** An open (or waiting) dialog: a promise of its result that can also change or close it. */
export interface DialogHandle<T> extends Promise<T> {
  /** Merges options into the dialog; a function receives the current ones. */
  update(options: DialogUpdate): void;
  /** Closes the dialog; the promise resolves as on cancel. */
  close(): void;
}

/** Opens dialogs from code: `useDialogs()` for the nearest `DialogProvider`, `dialog` for the one mounted last. */
export interface DialogController {
  /** Two actions: resolves true on confirm, false on cancel, Escape, `close()` or abort. */
  confirm(options: ConfirmOptions): DialogHandle<boolean>;
  /** One action: resolves when the dialog closes. */
  alert(options: ConfirmOptions): DialogHandle<void>;
  /** `alert` with the info icon. */
  info(options: ConfirmOptions): DialogHandle<void>;
  /** `alert` with the success icon. */
  success(options: ConfirmOptions): DialogHandle<void>;
  /** `alert` with the warning icon. */
  warning(options: ConfirmOptions): DialogHandle<void>;
  /** `alert` with the error icon. */
  danger(options: ConfirmOptions): DialogHandle<void>;
  /** Closes every open and waiting dialog, as `close()` on each. */
  closeAll(): void;
}

interface Entry {
  readonly id: number;
  readonly kind: 'confirm' | 'alert';
  readonly options: EntryOptions;
  readonly resolve: (value: boolean) => void;
}

function createController(setEntries: (update: (list: readonly Entry[]) => readonly Entry[]) => void): DialogController {
  let seq = 0;
  // The settle function of every open and waiting dialog.
  const live = new Map<number, (value: boolean) => void>();
  const push = <T,>(kind: Entry['kind'], { signal, ...options }: ConfirmOptions, result: (value: boolean) => T): DialogHandle<T> => {
    const id = ++seq;
    const abort = (): void => live.get(id)?.(false);
    const promise = new Promise<T>((resolve) => {
      if (signal?.aborted) return resolve(result(false));
      const settle = (value: boolean): void => {
        if (!live.delete(id)) return;
        signal?.removeEventListener('abort', abort);
        setEntries((list) => list.filter((e) => e.id !== id));
        resolve(result(value));
      };
      live.set(id, settle);
      signal?.addEventListener('abort', abort);
      setEntries((list) => [...list, { id, kind, options, resolve: settle }]);
    });
    return Object.assign(promise, {
      update: (next: DialogUpdate) =>
        setEntries((list) => list.map((e) => (e.id === id ? { ...e, options: { ...e.options, ...(typeof next === 'function' ? next(e.options) : next) } } : e))),
      close: abort,
    });
  };
  const alert = (options: ConfirmOptions): DialogHandle<void> => push('alert', options, () => undefined);
  return {
    confirm: (options) => push('confirm', options, (value) => value),
    alert,
    info: (options) => alert({ status: 'info', ...options }),
    success: (options) => alert({ status: 'success', ...options }),
    warning: (options) => alert({ status: 'warning', ...options }),
    danger: (options) => alert({ status: 'danger', ...options }),
    closeAll: () => {
      for (const settle of [...live.values()]) settle(false);
    },
  };
}

const ControllerContext = createContext<DialogController | null>(null);

/** The mounted providers, for `dialog`. Written by effects only, never on the server or in a render. */
const mounted: DialogController[] = [];

export interface DialogProviderProps {
  readonly children?: ReactNode;
  /** Dialogs shown at the same time, the newest on top; the others wait for their turn. Default 1. */
  readonly max?: number | undefined;
}

/**
 * Hosts the dialogs of `useConfirm()`, `useAlert()`, `useDialogs()` below it
 * and of the module-level `dialog`: a queue in its own state, nothing on the
 * server.
 */
export function DialogProvider(props: DialogProviderProps): ReactElement {
  const [entries, setEntries] = useState<readonly Entry[]>([]);
  const [controller] = useState(() => createController(setEntries));
  // A layout effect, so an effect of the application can already call `dialog`.
  useLayoutEffect(() => {
    mounted.push(controller);
    return () => void mounted.splice(mounted.indexOf(controller), 1);
  }, [controller]);
  return (
    <ControllerContext value={controller}>
      {props.children}
      {entries.slice(0, props.max ?? 1).map(({ id, kind, options, resolve }) => (
        <AlertDialog
          key={id}
          {...options}
          defaultOpen
          cancelLabel={kind === 'confirm' ? options.cancelLabel : undefined}
          onConfirm={() => {
            const result = options.onConfirm?.() as Promise<unknown> | undefined;
            if (!result?.then) return resolve(true);
            return result.then(() => resolve(true));
          }}
          // `onCancel` adds the Cancel button; an alert has one action and settles when it closes.
          onCancel={kind === 'confirm' ? () => (options.onCancel?.(), resolve(false)) : undefined}
          onOpenChange={(open, event) => {
            if (open) return;
            if (kind === 'alert' && event.reason !== 'confirm') options.onCancel?.();
            resolve(false);
          }}
        />
      ))}
    </ControllerContext>
  );
}

function useController(name: string): DialogController {
  const controller = use(ControllerContext);
  if (!controller) throw new Error(`[salmonui] ${name}() needs a <DialogProvider> above it.`);
  return controller;
}

/** Every way to open a dialog from code, bound to the nearest `DialogProvider`. */
export function useDialogs(): DialogController {
  return useController('useDialogs');
}

/** `await confirm({ title, description, tone })`: true on confirm, false on cancel, Escape or abort. */
export function useConfirm(): DialogController['confirm'] {
  return useController('useConfirm').confirm;
}

/** `await alert({ title, description })`: resolves when the user acknowledges (or on abort). */
export function useAlert(): DialogController['alert'] {
  return useController('useAlert').alert;
}

function last(name: string): DialogController {
  const controller = mounted.at(-1);
  if (!controller) throw new Error(`[salmonui] dialog.${name}() needs a mounted <DialogProvider>. Render one near the root of the application, and call it in the browser only.`);
  return controller;
}

/**
 * The same functions without a hook, for code outside React (a router guard, an
 * API client): they use the `DialogProvider` mounted last. Without one they
 * throw; `closeAll()` then does nothing.
 */
export const dialog: DialogController = {
  confirm: (options) => last('confirm').confirm(options),
  alert: (options) => last('alert').alert(options),
  info: (options) => last('info').info(options),
  success: (options) => last('success').success(options),
  warning: (options) => last('warning').warning(options),
  danger: (options) => last('danger').danger(options),
  closeAll: () => {
    for (const controller of [...mounted]) controller.closeAll();
  },
};
