'use client';

// Popconfirm: a confirm or cancel question in a Popover next to the element
// that asks it. APG Alert Dialog semantics without the modality:
// `role="alertdialog"`, labelled by the title, described by the description,
// initial focus on the least destructive action.

import { useEffect, useRef, type ReactElement, type ReactNode } from 'react';
import { Button } from '@salmonui/buttons/button';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { pressSource, type PressSource } from '@salmonui/core/internal/press';
import { StatusIcon, useAsyncConfirm, type AlertDialogLocaleText, type ConfirmButtonProps } from '../internal/confirm.js';
import { Popover, PopoverAnchor, PopoverDescription, PopoverSurface, PopoverTitle, type PopoverOpenChangeReason, type PopoverProps } from '../popover/Popover.js';

export type PopconfirmOpenChangeReason = PopoverOpenChangeReason | 'confirm' | 'cancel';

/** Second argument of `onOpenChange`. */
export interface PopconfirmOpenChangeEvent {
  readonly reason: PopconfirmOpenChangeReason;
  readonly source: PressSource | 'api';
}

export interface PopconfirmProps extends Pick<PopoverProps, 'open' | 'defaultOpen' | 'placement' | 'offset' | 'arrow' | 'trigger' | 'delay' | 'closeDelay' | 'collisionBoundary' | 'container'> {
  /** The trigger element: one element that takes focus, such as a `Button`. */
  readonly children?: ReactNode;
  /** The question. Labels the panel. */
  readonly title: ReactNode;
  readonly description?: ReactNode;
  /** Replaces the warning icon before the title; `false` hides it. Decorative. */
  readonly icon?: ReactNode;
  /** `'danger'` styles the confirm button for destructive actions. */
  readonly tone?: 'primary' | 'danger' | undefined;
  /** Default `localeText.ok` (`"OK"`). */
  readonly confirmLabel?: ReactNode;
  /** Default `localeText.cancel` (`"Cancel"`). */
  readonly cancelLabel?: ReactNode;
  /**
   * May return a promise: the confirm button shows its loading state and the
   * panel stays open until it fulfills. A rejection shows the reason's `Error`
   * message (else `localeText.error`) above the actions.
   */
  readonly onConfirm?: (() => unknown) | undefined;
  /** The cancel button was pressed. Other ways to close only reach `onOpenChange`. */
  readonly onCancel?: (() => void) | undefined;
  /** Default true. */
  readonly showCancel?: boolean | undefined;
  /** Button props of the confirm button. */
  readonly confirmProps?: ConfirmButtonProps | undefined;
  /** Button props of the cancel button. */
  readonly cancelProps?: ConfirmButtonProps | undefined;
  /** Never opens. The trigger element keeps its own disabled state. */
  readonly disabled?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean, event: PopconfirmOpenChangeEvent) => void) | undefined;
  /** Class of the panel, next to `.salmon-popconfirm`. */
  readonly className?: string | undefined;
  /** Strings of the `alertDialog` locale family. */
  readonly localeText?: AlertDialogLocaleText | undefined;
}

/** A confirmation next to its trigger (`role="alertdialog"`, `.salmon-popconfirm`). */
export function Popconfirm(props: PopconfirmProps): ReactElement {
  const { children, title, description, icon, tone = 'primary', confirmLabel, cancelLabel, onConfirm, onCancel, showCancel = true, confirmProps, cancelProps, disabled, open: openProp, defaultOpen, onOpenChange, placement = 'top', arrow = true, trigger, className, localeText: ownText, ...rest } = props;
  const text = useLocaleText<AlertDialogLocaleText>('alertDialog', ownText);
  const [open, setOpen] = useControllableState<boolean, [PopconfirmOpenChangeReason, PressSource | 'api']>(
    openProp,
    defaultOpen ?? false,
    onOpenChange && ((next, reason, source) => onOpenChange(next, Object.freeze({ reason, source }))),
    'Popconfirm open',
  );
  const action = useAsyncConfirm(text?.error);
  const { busy, error, reset } = action;
  const focus = useRef<HTMLButtonElement | null>(null);
  // A panel that opens again starts without the error or the pending confirm of the last one.
  useEffect(() => {
    if (open) return reset;
    // `reset` only sets state: the one of the opening render is as good as the latest.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  const glyph = icon ?? <StatusIcon status="warning" />;
  return (
    <Popover
      {...rest}
      open={open && !disabled}
      // A pending confirm ignores Escape, outside presses and the trigger.
      onOpenChange={(next, event) => busy || setOpen(next, event.reason, event.source)}
      placement={placement}
      arrow={arrow}
      trigger={disabled ? [] : trigger}
      initialFocus={focus}
    >
      <PopoverAnchor>{children}</PopoverAnchor>
      <PopoverSurface role="alertdialog" className={className ? `salmon-popconfirm ${className}` : 'salmon-popconfirm'}>
        <div className="salmon-popconfirm-message">
          {glyph === false ? null : (
            <span className="salmon-popconfirm-icon" aria-hidden="true">
              {glyph}
            </span>
          )}
          <div className="salmon-popconfirm-text">
            <PopoverTitle>{title}</PopoverTitle>
            {description === undefined ? null : <PopoverDescription>{description}</PopoverDescription>}
          </div>
        </div>
        {error ? (
          <div className="salmon-popconfirm-error" role="alert">
            {error}
          </div>
        ) : null}
        <div className="salmon-popconfirm-actions">
          {showCancel ? (
            <Button
              size="sm"
              variant="outline"
              {...cancelProps}
              ref={focus}
              disabled={busy || (cancelProps?.disabled ?? false)}
              onClick={(event) => {
                cancelProps?.onClick?.(event);
                if (event.defaultPrevented) return;
                onCancel?.();
                setOpen(false, 'cancel', pressSource(event));
              }}
            >
              {cancelLabel ?? text?.cancel ?? 'Cancel'}
            </Button>
          ) : null}
          <Button
            size="sm"
            tone={tone}
            loadingLabel={text?.loading}
            disabled={false}
            {...confirmProps}
            ref={showCancel ? undefined : focus}
            loading={busy || confirmProps?.loading}
            onClick={(event) => {
              confirmProps?.onClick?.(event);
              if (event.defaultPrevented) return;
              const source = pressSource(event);
              action.run(
                () => onConfirm?.(),
                () => setOpen(false, 'confirm', source),
              );
            }}
          >
            {confirmLabel ?? text?.ok ?? 'OK'}
          </Button>
        </div>
      </PopoverSurface>
    </Popover>
  );
}
