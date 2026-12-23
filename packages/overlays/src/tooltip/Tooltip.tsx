'use client';

// Tooltip (APG Tooltip): opens on hover
// and keyboard focus, closes on Escape, blur and pointer leave (after
// `closeDelay`), stays open while its content is hovered (WCAG 1.4.13),
// on touch only with `touch` (long press) or a `click` / `contextMenu`
// trigger. Content renders only while open (client only); the
// trigger's `aria-describedby` is set only while open, so server and client
// markup match. Lean by design (4 KB budget): positioning and top layer
// (`popover="hint"`) come from the overlay primitives; no dismiss stack or
// focus scope, and the one Escape listener exists only while open.

import {
  createContext,
  use,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type HTMLAttributes,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { createPortal } from 'react-dom';
import { ConfigContext } from '@salmonui/core/internal/config';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { themeScopeOf, useHydrated, useOverlayPosition, usePortalTarget, useTopLayer } from '@salmonui/core/internal/overlay';
import { splitOffset, toPlacement, type OverlayOffset, type OverlayPlacement } from '../internal/placement.js';
import { pointRect, type AnchorLike } from '@salmonui/core/internal/position';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';

export type TooltipPlacement = OverlayPlacement;
export type TooltipOffset = OverlayOffset;
export type TooltipOpenChangeReason = 'hover' | 'focus' | 'blur' | 'leave' | 'escape' | 'press' | 'click' | 'contextMenu' | 'longPress' | 'outside';
/** How the user can open the tooltip. */
export type TooltipTrigger = 'hover' | 'focus' | 'click' | 'contextMenu';

const DEFAULT_TRIGGER: readonly TooltipTrigger[] = ['hover', 'focus'];

/** Second argument of `onOpenChange`: frozen, allocated only when a callback is bound. */
export interface TooltipOpenChangeEvent {
  readonly reason: TooltipOpenChangeReason;
  readonly source: 'pointer' | 'keyboard';
}

/** Mutable box shared by a provider's tooltips (a ref, never React state). */
interface Shared {
  /** Time the skip-delay window started (a tooltip of the provider closed or started closing). */
  at: number;
  /** Closes the provider's open tooltip at once when another one opens (one tooltip at a time). */
  close: (() => void) | null;
}

interface Timing {
  readonly delay: number;
  readonly closeDelay: number;
  readonly skipDelay: number;
  readonly shared: Shared;
}

const TimingContext = createContext<Timing | null>(null);

export interface TooltipProviderProps {
  readonly children?: ReactNode;
  /** Open delay in ms for every tooltip inside. Default 600. */
  readonly delay?: number | undefined;
  /** Close delay in ms. Default 100. */
  readonly closeDelay?: number | undefined;
  /** After a tooltip closes, the next one opens without delay for this many ms. Default 300. */
  readonly skipDelay?: number | undefined;
}

/** Shares `delay` / `closeDelay` and the skip-delay window between tooltips (moving between triggers opens instantly). */
export function TooltipProvider(props: TooltipProviderProps): ReactElement {
  const shared = useState<Shared>(() => ({ at: -Infinity, close: null }))[0];
  const value: Timing = { delay: props.delay ?? 600, closeDelay: props.closeDelay ?? 100, skipDelay: props.skipDelay ?? 300, shared };
  return <TimingContext value={value}>{props.children}</TimingContext>;
}

/** Props `Tooltip` computes for the trigger (spread them in `render`). */
export interface TooltipTriggerProps {
  readonly 'aria-describedby'?: string | undefined;
  readonly onPointerEnter: (event: ReactPointerEvent<HTMLElement>) => void;
  readonly onPointerLeave: (event: ReactPointerEvent<HTMLElement>) => void;
  readonly onPointerMove?: ((event: ReactPointerEvent<HTMLElement>) => void) | undefined;
  readonly onPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
  readonly onFocus: (event: FocusEvent<HTMLElement>) => void;
  readonly onBlur: (event: FocusEvent<HTMLElement>) => void;
  readonly ref: (el: HTMLElement | null) => void;
  /** Present with the `click` trigger. */
  readonly onClick?: ((event: ReactMouseEvent<HTMLElement>) => void) | undefined;
  /** Present with the `contextMenu` trigger or `touch`. */
  readonly onContextMenu?: ((event: ReactMouseEvent<HTMLElement>) => void) | undefined;
  /** Present with `touch`. */
  readonly onClickCapture?: ((event: ReactMouseEvent<HTMLElement>) => void) | undefined;
  readonly onPointerUp?: ((event: ReactPointerEvent<HTMLElement>) => void) | undefined;
  readonly onPointerCancel?: ((event: ReactPointerEvent<HTMLElement>) => void) | undefined;
}

export type TooltipPart = 'content' | 'arrow';

/** `contentProps`: DOM attributes of the content element, `data-*` attributes included. */
export type TooltipContentProps = Omit<HTMLAttributes<HTMLDivElement>, 'id' | 'role'> & { readonly [attribute: `data-${string}`]: string | number | boolean | undefined };

export interface TooltipProps {
  /** Tooltip text or nodes (no interactive content: use `Popover`). Rendered only while open. */
  readonly content: ReactNode;
  /** The trigger, wrapped in a `display: contents` span; the first element child is the anchor and gets `aria-describedby`. */
  readonly children?: ReactNode;
  /** Renders the trigger element itself with the computed props (no wrapper span). Wins over `children`. */
  readonly render?: ((props: TooltipTriggerProps) => ReactElement) | undefined;
  readonly open?: boolean | undefined;
  readonly defaultOpen?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean, event: TooltipOpenChangeEvent) => void) | undefined;
  /** After the content is shown / removed. */
  readonly onAfterOpen?: (() => void) | undefined;
  readonly onAfterClose?: (() => void) | undefined;
  /** Logical placement resolved against `dir`. Default `'top'`. */
  readonly placement?: TooltipPlacement | undefined;
  /** Gap to the anchor in px (default 6) or `{ mainAxis, crossAxis }`. */
  readonly offset?: TooltipOffset | undefined;
  /** Arrow pointing at the anchor. Default true. */
  readonly arrow?: boolean | undefined;
  /** Element whose box limits flip and shift. Default the viewport. */
  readonly collisionBoundary?: Element | null | undefined;
  /** Portal target (the tooltip is in the top layer where the Popover API exists). Default `document.body`. */
  readonly container?: Element | null | undefined;
  /** Open delay in ms (default from `Tooltip.Provider`, else 600). */
  readonly delay?: number | undefined;
  /** Close delay in ms (default from `Tooltip.Provider`, else 100). */
  readonly closeDelay?: number | undefined;
  /** Follows the pointer over the trigger (CSS translate written per frame, never React state). */
  readonly followCursor?: boolean | undefined;
  /** What opens it. Default `['hover', 'focus']`. */
  readonly trigger?: TooltipTrigger | readonly TooltipTrigger[] | undefined;
  /** Also opens on a 500 ms touch long press. Default false. */
  readonly touch?: boolean | undefined;
  /** Background color of the content and arrow (any CSS color). */
  readonly color?: string | undefined;
  /** Never opens. */
  readonly disabled?: boolean | undefined;
  /** Extra attributes for the content element, `data-*` included (`id` is reserved for `aria-describedby`). */
  readonly contentProps?: TooltipContentProps | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
  readonly classNames?: Partial<Record<TooltipPart, string>> | undefined;
  readonly styles?: Partial<Record<TooltipPart, CSSProperties>> | undefined;
  /** The content element (`role="tooltip"`). */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

const cx = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

/**
 * Tooltip. Styling hooks: `.salmon-tooltip` (content, `data-side`,
 * `data-placement`), `.salmon-tooltip-arrow`, `.salmon-tooltip-trigger`
 * (the `display: contents` wrapper).
 */
export function Tooltip(props: TooltipProps): ReactElement {
  const { open: openProp, defaultOpen, onOpenChange, onAfterOpen, onAfterClose, disabled, render, children, followCursor } = props;
  const provider = use(TimingContext);
  // Without a provider each tooltip keeps its own box (no module-level state).
  const own = useState<Shared>(() => ({ at: -Infinity, close: null }))[0];
  const shared = provider?.shared ?? own;
  const delay = props.delay ?? provider?.delay ?? 600;
  const closeDelay = props.closeDelay ?? provider?.closeDelay ?? 100;
  const skipDelay = provider?.skipDelay ?? 0;
  const notify = onOpenChange && ((next: boolean, reason: TooltipOpenChangeReason, source: 'pointer' | 'keyboard') => onOpenChange(next, Object.freeze({ reason, source })));
  const [openState, setOpen] = useControllableState<boolean, [TooltipOpenChangeReason, 'pointer' | 'keyboard']>(openProp, defaultOpen ?? false, notify, 'Tooltip open');
  const hydrated = useHydrated();
  const open = openState && hydrated && !disabled;
  const id = useId();
  // Transients: timers, the trigger element, the pointer point. Never state.
  const live = useState<{ timer: number; trigger: HTMLElement | null; point: AnchorLike | null; place: () => void; atPoint: boolean; pinned: boolean; press: number; x: number; y: number; long: boolean }>(() => ({ timer: 0, trigger: null, point: null, place: () => {}, atPoint: false, pinned: false, press: 0, x: 0, y: 0, long: false }))[0];
  const triggers = typeof props.trigger === 'string' ? [props.trigger] : (props.trigger ?? DEFAULT_TRIGGER);
  const hover = triggers.includes('hover');
  const byClick = triggers.includes('click');
  const byMenu = triggers.includes('contextMenu');
  const touch = props.touch === true;
  const cancelPress = (): void => {
    globalThis.clearTimeout(live.press);
    live.press = 0;
  };
  const clear = (): void => {
    globalThis.clearTimeout(live.timer);
    live.timer = 0;
  };
  const schedule = (next: boolean, ms: number, reason: TooltipOpenChangeReason, source: 'pointer' | 'keyboard'): void => {
    clear();
    const run = (): void => {
      live.timer = 0;
      if (next) {
        if (shared.close !== close) shared.close?.();
        shared.close = close;
      } else {
        if (shared.close === close) shared.close = null;
        live.pinned = false;
        shared.at = performance.now();
      }
      setOpen(next, reason, source);
    };
    if (ms <= 0) run();
    else live.timer = globalThis.setTimeout(run, ms) as unknown as number;
  };
  const openDelay = (): number => (performance.now() - shared.at < skipDelay ? 0 : delay);
  // Stable per instance: lets a sibling tooltip of the provider close this one.
  const close = useState(() => () => schedule(false, 0, 'leave', 'pointer'))[0];
  useEffect(
    () => () => {
      clear();
      cancelPress();
      // Removed while open: the provider's next tooltip must not close this one.
      if (shared.close === close) shared.close = null;
    },
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );
  // After-open / after-close notifications (not on mount).
  const was = useRef(open);
  useEffect(() => {
    if (was.current === open) return;
    was.current = open;
    if (!open) live.pinned = false;
    (open ? onAfterOpen : onAfterClose)?.();
  });
  // Escape closes the tooltip only (capture, so a surrounding dialog keeps its state); installed only while open.
  useEffect(() => {
    if (!open) return;
    const doc = live.trigger?.ownerDocument ?? globalThis.document;
    const onKey = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape' || event.isComposing) return;
      event.preventDefault();
      event.stopPropagation();
      schedule(false, 0, 'escape', 'keyboard');
    };
    // A tooltip opened by click, context menu or long press also closes on an outside press.
    const onDown = (event: PointerEvent): void => {
      if (!live.pinned) return;
      if (event.composedPath().some((node) => node === live.trigger || (node as Element).id === id)) return;
      schedule(false, 0, 'outside', 'pointer');
    };
    doc.addEventListener('keydown', onKey, true);
    doc.addEventListener('pointerdown', onDown, true);
    return () => {
      doc.removeEventListener('keydown', onKey, true);
      doc.removeEventListener('pointerdown', onDown, true);
    };
  });
  // Opens and keeps open until Escape, an outside press or the trigger is used again.
  const pin = (reason: TooltipOpenChangeReason, source: 'pointer' | 'keyboard', atPoint: boolean): void => {
    live.pinned = true;
    live.atPoint = atPoint;
    schedule(true, 0, reason, source);
    if (open) live.place();
  };
  const longPress = (): void => {
    cancelPress();
    live.long = true;
    pin('longPress', 'pointer', false);
  };
  const triggerProps: TooltipTriggerProps = {
    'aria-describedby': open ? id : undefined,
    ref: (el) => {
      live.trigger = el;
    },
    onPointerEnter: (event) => {
      if (disabled || !hover || event.pointerType === 'touch') return;
      if (open && live.pinned) return clear();
      live.pinned = false;
      live.atPoint = false;
      if (followCursor) live.point = pointRect(event.clientX, event.clientY);
      schedule(true, openDelay(), 'hover', 'pointer');
    },
    ...((followCursor && hover) || touch
      ? {
          onPointerMove: (event: ReactPointerEvent<HTMLElement>) => {
            if (live.press && Math.hypot(event.clientX - live.x, event.clientY - live.y) > 10) cancelPress();
            if (!followCursor || !hover || live.atPoint) return;
            live.point = pointRect(event.clientX, event.clientY);
            live.place();
          },
        }
      : null),
    onPointerLeave: (event) => {
      if (event.pointerType === 'touch' || !hover) return;
      if (open && live.pinned) return;
      // Leaving an open tooltip starts the provider's skip window, so the next trigger opens at once.
      if (open) shared.at = performance.now() + closeDelay;
      schedule(false, closeDelay, 'leave', 'pointer');
    },
    onPointerDown: (event) => {
      live.long = false;
      if (touch && !disabled && event.pointerType === 'touch') {
        cancelPress();
        live.x = event.clientX;
        live.y = event.clientY;
        live.press = globalThis.setTimeout(longPress, 500) as unknown as number;
      }
      // With `click` the click decides; a right press is left to `contextMenu`.
      if (byClick || (byMenu && event.button === 2)) clear();
      else if (open || live.timer) schedule(false, 0, 'press', 'pointer');
    },
    onFocus: (event) => {
      // Keyboard focus only (APG): a pointer focus is covered by hover.
      if (!disabled && triggers.includes('focus') && (event.target as HTMLElement).matches?.(':focus-visible')) {
        // Placed at the trigger, not where the pointer was last (followCursor).
        live.point = null;
        live.atPoint = false;
        schedule(true, 0, 'focus', 'keyboard');
      }
    },
    onBlur: (event) => {
      // A pinned tooltip survives a blur to nothing (a press on its own text).
      if (!live.pinned || event.relatedTarget) schedule(false, 0, 'blur', 'keyboard');
    },
    ...(byClick
      ? {
          onClick: (event: ReactMouseEvent<HTMLElement>) => {
            if (disabled) return;
            const source = event.detail === 0 ? 'keyboard' : 'pointer';
            if (open && (live.pinned || !hover)) schedule(false, 0, 'click', source);
            else pin('click', source, false);
          },
        }
      : null),
    ...(byMenu || touch
      ? {
          onContextMenu: (event: ReactMouseEvent<HTMLElement>) => {
            if (disabled) return;
            // The platform's long-press menu, before or after our own timer.
            if (live.press || live.long) {
              event.preventDefault();
              if (live.press) longPress();
              return;
            }
            if (!byMenu) return;
            event.preventDefault();
            // A keyboard context menu may carry no coordinates: place at the trigger then.
            const atPoint = event.clientX !== 0 || event.clientY !== 0;
            if (atPoint) live.point = pointRect(event.clientX, event.clientY);
            pin('contextMenu', atPoint ? 'pointer' : 'keyboard', atPoint);
          },
        }
      : null),
    ...(touch
      ? {
          onPointerUp: cancelPress,
          onPointerCancel: cancelPress,
          onClickCapture: (event: ReactMouseEvent<HTMLElement>) => {
            if (!live.long || event.detail === 0) return;
            live.long = false;
            event.preventDefault();
            event.stopPropagation();
          },
        }
      : null),
  };
  let trigger: ReactElement;
  if (render) trigger = render(triggerProps);
  else {
    const { ref, 'aria-describedby': _d, ...handlers } = triggerProps;
    trigger = (
      <span className="salmon-tooltip-trigger" style={{ display: 'contents' }} {...handlers} ref={(el) => ref((el?.firstElementChild as HTMLElement | null) ?? null)}>
        {children}
      </span>
    );
  }
  return (
    <>
      {trigger}
      {open ? <TooltipContent {...props} id={id} live={live} onEnter={clear} onLeave={() => (hover && !live.pinned ? schedule(false, closeDelay, 'leave', 'pointer') : undefined)} describe={!render} /> : null}
    </>
  );
}

interface ContentProps extends TooltipProps {
  readonly id: string;
  readonly live: { trigger: HTMLElement | null; point: AnchorLike | null; place: () => void; atPoint: boolean };
  readonly onEnter: () => void;
  readonly onLeave: () => void;
  /** Wrapper mode: write `aria-describedby` on the trigger element while mounted. */
  readonly describe: boolean;
}

function TooltipContent(props: ContentProps): ReactNode {
  const { id, live, content, className, style, classNames, styles, contentProps, ref, arrow, color } = props;
  const own = useRef<HTMLDivElement | null>(null);
  const setRef = useMergedRef(ref, own);
  const { main, cross } = splitOffset(props.offset, 6);
  useTopLayer(own, true, 'hint');
  const place = useOverlayPosition(own, () => ((props.followCursor || live.atPoint) && live.point) || live.trigger, {
    placement: toPlacement(props.placement, 'top'),
    offset: main,
    crossOffset: cross,
    collisionBoundary: props.collisionBoundary,
  });
  useLayoutEffect(() => {
    live.place = place;
  });
  useLayoutEffect(() => {
    const el = props.describe ? live.trigger : null;
    if (!el) return;
    const before = el.getAttribute('aria-describedby');
    el.setAttribute('aria-describedby', before ? `${before} ${id}` : id);
    return () => {
      if (before) el.setAttribute('aria-describedby', before);
      else el.removeAttribute('aria-describedby');
    };
  }, [id, live, props.describe]);
  const config = use(ConfigContext);
  const target = usePortalTarget(() => props.container ?? themeScopeOf(live.trigger, config));
  if (!target) return null;
  return createPortal(
    <div
      {...contentProps}
      ref={setRef}
      id={id}
      role="tooltip"
      className={cx(cx('salmon-tooltip', className), classNames?.content)}
      style={{ position: 'fixed', top: 0, left: 0, margin: 0, ...(color ? { '--salmon-tooltip-color': color } : null), ...style, ...styles?.content }}
      data-color={color ? '' : undefined}
      data-arrow={arrow === false ? undefined : ''}
      data-salmon-overlay=""
      onPointerEnter={props.onEnter}
      onPointerLeave={props.onLeave}
    >
      {content}
      {arrow === false ? null : <span className={cx('salmon-tooltip-arrow', classNames?.arrow)} style={styles?.arrow} aria-hidden="true" />}
    </div>,
    target,
  );
}

Tooltip.Provider = TooltipProvider;
