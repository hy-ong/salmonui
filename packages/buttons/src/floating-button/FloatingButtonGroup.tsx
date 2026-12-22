'use client';

import { useEffect, useId, useRef, useState, type HTMLAttributes, type PointerEvent, type ReactElement, type ReactNode, type Ref } from 'react';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { useDismiss } from '@salmonui/core/internal/dismiss';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { pressSource } from '@salmonui/core/internal/press';
import { Button, type ButtonFloatingPosition } from '../button/Button.js';
import { ButtonGroupContext, type ButtonShape, type ButtonSize, type ButtonTone, type ButtonVariant, type ChangeSource } from '../button/context.js';

/** Side of the trigger the buttons open on; `start` / `end` are logical. */
export type FloatingButtonGroupDirection = 'up' | 'down' | 'start' | 'end';

/** `onOpenChange` event (frozen). */
export interface FloatingButtonGroupOpenChangeEvent {
  readonly source: ChangeSource;
  readonly reason: 'trigger' | 'hover' | 'leave' | 'escape' | 'outside';
}

export interface FloatingButtonGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'role'> {
  /** `Button`s and a `BackToTop`; inside the group they float with it. */
  children?: ReactNode;
  /** Default `'bottomEnd'`. */
  floating?: ButtonFloatingPosition | undefined;
  /** `'viewport'` (default) or `'parent'` (the nearest positioned ancestor). */
  floatingScope?: 'viewport' | 'parent' | undefined;
  /** Adds a trigger button that shows the others on click, or also while the mouse is over the group. Without it they are always shown. */
  trigger?: 'click' | 'hover' | undefined;
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onOpenChange?: ((open: boolean, event: FloatingButtonGroupOpenChangeEvent) => void) | undefined;
  /** Icon of the trigger (default a plus) and of the open trigger (default a cross). */
  icon?: ReactNode;
  closeIcon?: ReactNode;
  /** Default `'down'` for the top positions, else `'up'`. */
  direction?: FloatingButtonGroupDirection | undefined;
  /** Look of the trigger (`tone` default `'primary'`) and default of the buttons. */
  variant?: ButtonVariant | undefined;
  tone?: ButtonTone | undefined;
  size?: ButtonSize | undefined;
  shape?: ButtonShape | undefined;
  disabled?: boolean | undefined;
  /** Names the group, and its trigger. */
  'aria-label'?: string | undefined;
  ref?: Ref<HTMLDivElement> | undefined;
}

/** Time to cross back into the group before a hover close. */
const LEAVE_MS = 100;

const glyph = (d: string) => (
  <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" focusable="false">
    <path d={d} />
  </svg>
);
const PLUS = glyph('M8 3v10M3 8h10');
const CROSS = glyph('M4 4l8 8M12 4l-8 8');

/**
 * A stack of floating buttons, always shown or opened by a trigger
 * (`aria-expanded`, `aria-controls`). `.salmon-floating-button-group` with
 * `data-position`, `data-scope`, `data-direction`, `data-open`.
 */
export function FloatingButtonGroup(props: FloatingButtonGroupProps): ReactElement {
  const {
    children,
    floating = 'bottomEnd',
    floatingScope = 'viewport',
    trigger,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    icon = PLUS,
    closeIcon = CROSS,
    direction = floating.startsWith('top') ? 'down' : 'up',
    variant,
    tone,
    size,
    shape,
    disabled,
    className,
    onPointerEnter,
    onPointerLeave,
    'aria-label': label,
    'aria-labelledby': labelledBy,
    ref,
    ...rest
  } = props;
  const [isOpen, propose] = useControllableState<boolean, [FloatingButtonGroupOpenChangeEvent]>(openProp, defaultOpen, onOpenChange, 'FloatingButtonGroup open');
  const set = (next: boolean, reason: FloatingButtonGroupOpenChangeEvent['reason'], source: ChangeSource): void => propose(next, Object.freeze({ reason, source }));
  const shown = trigger !== undefined && isOpen;
  const root = useRef<HTMLDivElement | null>(null);
  const button = useRef<HTMLButtonElement | null>(null);
  const setRef = useMergedRef(ref, root);
  const listId = useId();
  const triggerId = useId();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), [isOpen]);
  useDismiss(root, {
    enabled: shown,
    onDismiss: (reason) => {
      if (reason !== 'escape') return set(false, 'outside', 'pointer');
      // The focused button is about to go.
      if (root.current?.contains(root.current.ownerDocument.activeElement)) button.current?.focus({ preventScroll: true });
      set(false, 'escape', 'keyboard');
    },
  });
  const hover = trigger === 'hover' && !disabled;
  const [mouse, setMouse] = useState(false);
  const style = { variant, tone, size, shape, disabled, floating: true };
  const buttons = <ButtonGroupContext value={style}>{children}</ButtonGroupContext>;
  return (
    <div
      {...rest}
      role={trigger ? undefined : 'group'}
      aria-label={trigger ? undefined : label}
      aria-labelledby={trigger ? undefined : labelledBy}
      ref={setRef}
      className={className ? `salmon-floating-button-group ${className}` : 'salmon-floating-button-group'}
      data-position={floating}
      data-scope={floatingScope}
      data-direction={direction}
      data-open={shown ? '' : undefined}
      onPointerEnter={(event: PointerEvent<HTMLDivElement>) => {
        onPointerEnter?.(event);
        if (!hover || event.pointerType === 'touch') return;
        clearTimeout(timer.current);
        setMouse(true);
        if (!isOpen) set(true, 'hover', 'pointer');
      }}
      onPointerLeave={(event: PointerEvent<HTMLDivElement>) => {
        onPointerLeave?.(event);
        if (!hover || event.pointerType === 'touch') return;
        setMouse(false);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => set(false, 'leave', 'pointer'), LEAVE_MS);
      }}
    >
      {trigger ? (
        <>
          <ButtonGroupContext value={style}>
            <Button
              ref={button}
              id={triggerId}
              iconOnly
              aria-label={label as string}
              aria-labelledby={labelledBy}
              aria-expanded={shown}
              aria-controls={shown ? listId : undefined}
              tone={tone ?? 'primary'}
              iconStart={shown ? closeIcon : icon}
              onClick={(event) => {
                const source = pressSource(event);
                // The mouse over the group already keeps it open.
                if (hover && mouse && source === 'pointer' && isOpen) return;
                set(!isOpen, 'trigger', source);
              }}
            />
          </ButtonGroupContext>
          {shown ? (
            <div className="salmon-floating-button-list" id={listId} role="group" aria-labelledby={labelledBy ?? triggerId}>
              {buttons}
            </div>
          ) : null}
        </>
      ) : (
        buttons
      )}
    </div>
  );
}
