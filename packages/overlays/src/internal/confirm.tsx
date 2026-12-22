'use client';

// Shared by the built-in actions of Dialog and AlertDialog and by Popconfirm:
// the button props, the async confirm state, the status icons and the
// `alertDialog` locale text.

import { useRef, useState, type ReactElement } from 'react';
import type { ButtonBaseProps } from '@salmonui/buttons/button';

export interface AlertDialogLocaleText {
  /** Confirm label without `confirmLabel`. Default `"OK"`. */
  readonly ok?: string | undefined;
  /** Cancel label without `cancelLabel` (AlertDialog: only used when `onCancel` or a cancel label exists). Default `"Cancel"`. */
  readonly cancel?: string | undefined;
  /** Screen reader text of the confirm button while `onConfirm` is pending. Default the Button's (`"Loading"`). */
  readonly loading?: string | undefined;
  /** Error text after a rejected `onConfirm` whose reason is not an `Error` with a message. Default `"Something went wrong. Try again."`. */
  readonly error?: string | undefined;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly alertDialog?: AlertDialogLocaleText | undefined;
  }
}

/** Button props of a built-in confirm or cancel button (`confirmProps`, `cancelProps`), `data-*` attributes included. */
export type ConfirmButtonProps = Omit<ButtonBaseProps, 'children' | 'iconOnly' | 'render' | 'ref'> & { readonly [attribute: `data-${string}`]: string | number | boolean | undefined };

/** What a confirmation is about: sets its icon and the icon's color. */
export type ConfirmStatus = 'info' | 'success' | 'warning' | 'danger';

// The glyphs of Message, in its circle.
const GLYPH: Record<ConfirmStatus, string> = { info: 'M8 7.5v4m0-6.5v.5', success: 'M5 8l2 2 4-4', warning: 'M8 4.5v4m0 2.5v.5', danger: 'M6 6l4 4m0-4-4 4' };

export function StatusIcon({ status }: { readonly status: ConfirmStatus }): ReactElement {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" focusable="false">
      <path d={`M1.5 8a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0${GLYPH[status]}`} />
    </svg>
  );
}

export interface AsyncConfirm {
  /** A promise of the last `run` is pending. */
  readonly busy: boolean;
  /** The text of the last rejection. */
  readonly error: string | undefined;
  /** Runs `action`, then `done`: at once, or when the returned promise fulfills. Ignored while busy. */
  run(action: () => unknown, done: () => void): void;
  /** Clears the error and drops a pending `run`: its `done` is not called. */
  reset(): void;
}

/** The state of an `onConfirm` that may return a promise. */
export function useAsyncConfirm(errorText: string | undefined): AsyncConfirm {
  // `true` while pending, the error text after a rejection.
  const [state, setState] = useState<true | string | null>(null);
  // The current run; a promise of an older one settles into nothing.
  const current = useRef(0);
  return {
    busy: state === true,
    error: typeof state === 'string' ? state : undefined,
    run(action, done) {
      if (state === true) return;
      const result = action() as Promise<unknown> | undefined;
      if (!result?.then) return done();
      const id = ++current.current;
      setState(true);
      result.then(
        () => {
          if (id !== current.current) return;
          setState(null);
          done();
        },
        (reason: unknown) => id === current.current && setState((reason instanceof Error && reason.message) || errorText || 'Something went wrong. Try again.'),
      );
    },
    reset: () => {
      current.current++;
      setState(null);
    },
  };
}
