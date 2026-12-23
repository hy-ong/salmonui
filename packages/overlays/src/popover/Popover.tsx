'use client';

// Popover: a non-modal, interactive
// anchored overlay. APG non-modal dialog guidance: `role="dialog"` without
// `aria-modal`, focus moves in on open and returns to the trigger on close,
// Tab is not contained. Built on the internal overlay, dismiss and focus
// primitives; content renders only while open (client only), so the server
// HTML holds the trigger alone.

import {
  createContext,
  use,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type FocusEvent,
  type HTMLAttributes,
  type MouseEvent,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
  type RefObject,
  type TouchEvent,
} from 'react';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { Overlay, useHydrated } from '@salmonui/core/internal/overlay';
import { splitOffset, toPlacement, type OverlayOffset, type OverlayPlacement } from '../internal/placement.js';
import { pressSource, type PressSource } from '@salmonui/core/internal/press';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';

export type PopoverPlacement = OverlayPlacement;
export type PopoverOffset = OverlayOffset;
export type PopoverOpenChangeReason = 'trigger' | 'close' | 'escape' | 'outside' | 'focus-outside' | 'hover' | 'leave' | 'focus' | 'contextMenu' | 'api';
/** What opens the popover: a press, hovering, focusing or a right click (or long press) on the trigger. */
export type PopoverTriggerMode = 'click' | 'hover' | 'focus' | 'contextMenu';

/** Second argument of `onOpenChange`: frozen, allocated only when a callback is bound. */
export interface PopoverOpenChangeEvent {
  readonly reason: PopoverOpenChangeReason;
  readonly source: PressSource | 'api';
}

export interface PopoverProps {
  /** `Popover.Trigger` and `Popover.Content` (any order, any depth); with `title` or `content`, the trigger element itself. */
  readonly children?: ReactNode;
  /** Shorthand for a `Popover.Content` with this body: `children` is then the trigger element (`<Popover content="…"><Button>Help</Button></Popover>`). */
  readonly content?: ReactNode;
  /** Shorthand for a `Popover.Title` above `content`. */
  readonly title?: ReactNode;
  /** What opens it, one or several. Default `'click'`. A popover opened by hover or focus leaves the focus on the trigger. */
  readonly trigger?: PopoverTriggerMode | readonly PopoverTriggerMode[] | undefined;
  /** Milliseconds before a hover opens it. Default 100. */
  readonly delay?: number | undefined;
  /** Milliseconds before leaving the trigger and the content closes a hovered popover. Default 100. */
  readonly closeDelay?: number | undefined;
  /** Background color (any CSS color) of the content and the arrow; the text turns black or white for contrast. */
  readonly color?: string | undefined;
  readonly open?: boolean | undefined;
  /** Applied after hydration, so server and client markup stay identical. */
  readonly defaultOpen?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean, event: PopoverOpenChangeEvent) => void) | undefined;
  /** Logical placement, resolved against `dir`. Default `'bottom'`. Flips and shifts to stay inside the collision boundary. */
  readonly placement?: PopoverPlacement | undefined;
  /** Gap to the anchor in px (default 8), or `{ mainAxis, crossAxis }`. */
  readonly offset?: PopoverOffset | undefined;
  /** Renders an arrow pointing at the anchor. Default false. */
  readonly arrow?: boolean | undefined;
  /** Element whose box limits flip and shift (a scrolling container). Default the viewport. */
  readonly collisionBoundary?: Element | null | undefined;
  /** Anchor element other than the trigger (a field the popover belongs to). */
  readonly anchor?: RefObject<Element | null> | undefined;
  /** Portal target for browsers without the Popover API (top layer otherwise). Default `document.body`. */
  readonly container?: Element | null | undefined;
  /** Close on a press outside the content and trigger. Default true. */
  readonly closeOnOutsidePress?: boolean | undefined;
  /** Close on Escape. Default true. */
  readonly closeOnEscape?: boolean | undefined;
  /** Close when focus moves outside (Tab past the last control). Default true. */
  readonly closeOnFocusOutside?: boolean | undefined;
  /** Initial focus: the first tabbable control (default), the content element, an element, or none. */
  readonly initialFocus?: 'first' | 'container' | RefObject<HTMLElement | null> | false | undefined;
  /** Return focus to the trigger on close. Default true. */
  readonly returnFocus?: boolean | undefined;
}

interface PopoverContextValue {
  readonly open: boolean;
  readonly setOpen: (open: boolean, reason: PopoverOpenChangeReason, source: PressSource | 'api') => void;
  readonly triggerRef: RefObject<HTMLElement | null>;
  readonly contentId: string;
  readonly titleId: string;
  readonly descriptionId: string;
  readonly props: PopoverProps;
  readonly contentRef: RefObject<HTMLDivElement | null>;
  /** Handlers of the trigger element for `props.trigger`. */
  readonly handlers: TriggerHandlers;
  readonly contentHandlers: Pick<TriggerHandlers, 'onPointerEnter' | 'onPointerLeave' | 'onFocus'>;
  /** Opened by hover or focus: the focus stays where it is, also on close, until it moves into the content. */
  readonly passive: boolean;
  /** The pointer position of a `contextMenu` open. */
  readonly point: PointAnchor | null;
}

interface TriggerHandlers {
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  onContextMenu?: (event: MouseEvent<HTMLElement>) => void;
  onPointerDown?: (event: PointerEvent<HTMLElement>) => void;
  onPointerMove?: (event: PointerEvent<HTMLElement>) => void;
  onPointerUp?: (event: PointerEvent<HTMLElement>) => void;
  onPointerCancel?: (event: PointerEvent<HTMLElement>) => void;
  onTouchEnd?: (event: TouchEvent<HTMLElement>) => void;
  onPointerEnter?: (event: PointerEvent<HTMLElement>) => void;
  onPointerLeave?: (event: PointerEvent<HTMLElement>) => void;
  onFocus?: (event: FocusEvent<HTMLElement>) => void;
}

/** A virtual anchor: `closest` lets the overlay find the dialog or theme scope of the trigger. */
interface PointAnchor {
  getBoundingClientRect(): { left: number; top: number; width: number; height: number };
  closest(selector: string): Element;
}

/** A touch held this long (ms) without moving further than the slop (px) opens a `contextMenu` popover, as in ContextMenu. */
const LONG_PRESS_MS = 500;
const LONG_PRESS_SLOP = 8;
/** iOS: a long press on a link or an image shows no callout over the popover. */
const NO_CALLOUT: CSSProperties = { WebkitTouchCallout: 'none' };

const PopoverContext = createContext<PopoverContextValue | null>(null);

/** `base` plus the caller's `className`. */
const cx = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

/** Parts read the root's context; rendering a part outside `<Popover>` is a usage error (throws on the null context). */
const usePopoverContext = (): PopoverContextValue => use(PopoverContext) as PopoverContextValue;

/**
 * Popover root: holds the open triad and the ids. Renders no element of its
 * own.
 */
export function Popover(props: PopoverProps): ReactElement {
  const { open: openProp, defaultOpen, onOpenChange } = props;
  // The event object is allocated only when a callback is bound.
  const notify = onOpenChange && ((open: boolean, reason: PopoverOpenChangeReason, source: PressSource | 'api') => onOpenChange(open, Object.freeze({ reason, source })));
  const [open, setOpenState] = useControllableState<boolean, [PopoverOpenChangeReason, PressSource | 'api']>(openProp, defaultOpen ?? false, notify, 'Popover open');
  const triggerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [passive, setPassive] = useState(false);
  const [point, setPoint] = useState<PointAnchor | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const press = useRef<{ timer?: ReturnType<typeof setTimeout> | undefined; x: number; y: number; fired: boolean }>({ x: 0, y: 0, fired: false });
  const openAtPress = useRef(false);
  const returning = useRef(false);
  const base = useId();
  // The server and the hydration render show the popover closed (content is
  // client only); an initially open popover opens right after hydration.
  const hydrated = useHydrated();
  const shown = open && hydrated;
  const endPress = (): void => {
    clearTimeout(press.current.timer);
    press.current.timer = undefined;
  };
  useEffect(
    () => () => {
      clearTimeout(timer.current);
      clearTimeout(press.current.timer);
    },
    [],
  );
  // Closing gives the focus back to the trigger, which must not open a `focus` popover again.
  useLayoutEffect(() => {
    if (!shown) return;
    return () => {
      returning.current = true;
      setTimeout(() => (returning.current = false));
    };
  }, [shown]);
  const setOpen: PopoverContextValue['setOpen'] = (next, reason, source) => {
    clearTimeout(timer.current);
    if (next) {
      setPassive(reason === 'hover' || reason === 'focus');
      if (reason !== 'contextMenu') setPoint(null);
    }
    setOpenState(next, reason, source);
  };
  const modes: readonly PopoverTriggerMode[] = typeof props.trigger === 'string' ? [props.trigger] : (props.trigger ?? ['click']);
  const hover = modes.includes('hover');
  const byFocus = modes.includes('focus');
  const handlers: TriggerHandlers = {};
  if (modes.includes('click') || hover) {
    if (byFocus) handlers.onPointerDown = () => (openAtPress.current = shown);
    handlers.onClick = (event) => {
      const source = pressSource(event);
      // Without `click`, a hover popover still opens for a tap and for Enter or Space.
      if (source === 'pointer' && !modes.includes('click')) return;
      // With `focus`, the press may have opened it already by focusing the trigger.
      setOpen(byFocus && source !== 'keyboard' ? !openAtPress.current : !shown, 'trigger', source);
    };
  }
  const later = (next: boolean, reason: PopoverOpenChangeReason, ms: number): void => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      // Working inside a hovered popover keeps it open.
      if (next || !contentRef.current?.contains(contentRef.current.ownerDocument.activeElement)) setOpen(next, reason, 'pointer');
    }, ms);
  };
  const contentHandlers: PopoverContextValue['contentHandlers'] = {};
  if (passive) contentHandlers.onFocus = () => setPassive(false);
  if (hover) {
    const leave = (event: PointerEvent<HTMLElement>): void => {
      if (event.pointerType === 'touch') return;
      if (!shown || passive) later(false, 'leave', props.closeDelay ?? 100);
    };
    handlers.onPointerEnter = (event) => {
      if (event.pointerType === 'touch') return;
      if (shown) clearTimeout(timer.current);
      else later(true, 'hover', props.delay ?? 100);
    };
    handlers.onPointerLeave = leave;
    contentHandlers.onPointerEnter = () => clearTimeout(timer.current);
    contentHandlers.onPointerLeave = leave;
  }
  if (byFocus)
    handlers.onFocus = () => {
      if (!returning.current && !shown) setOpen(true, 'focus', 'keyboard');
    };
  if (modes.includes('contextMenu')) {
    const openAt = (el: HTMLElement, left: number, top: number, source: PressSource): void => {
      setPoint({ getBoundingClientRect: () => ({ left, top, width: 0, height: 0 }), closest: (selector) => el.closest(selector) ?? el.ownerDocument.body });
      setOpen(true, 'contextMenu', source);
    };
    handlers.onContextMenu = (event) => {
      event.preventDefault();
      endPress();
      // The browser's own long-press event after the one below.
      if (press.current.fired) return;
      openAt(event.currentTarget, event.clientX, event.clientY, pressSource(event));
    };
    // iOS sends no contextmenu event for a long press.
    const pointerDown = handlers.onPointerDown;
    handlers.onPointerDown = (event) => {
      pointerDown?.(event);
      endPress();
      press.current.fired = false;
      if (event.pointerType !== 'touch' || !event.isPrimary) return;
      const { currentTarget: el, clientX: x, clientY: y } = event;
      press.current.x = x;
      press.current.y = y;
      press.current.timer = setTimeout(() => {
        press.current.fired = true;
        openAt(el, x, y, 'touch');
      }, LONG_PRESS_MS);
    };
    handlers.onPointerMove = (event) => {
      if (Math.hypot(event.clientX - press.current.x, event.clientY - press.current.y) > LONG_PRESS_SLOP) endPress();
    };
    handlers.onPointerUp = handlers.onPointerCancel = endPress;
    // The release of a long press is no click: it would toggle the popover or move the focus out of it.
    handlers.onTouchEnd = (event) => {
      if (press.current.fired) event.preventDefault();
    };
  }
  const value: PopoverContextValue = {
    open: shown,
    setOpen,
    contentRef,
    handlers,
    contentHandlers,
    passive,
    point,
    triggerRef,
    contentId: `${base}-content`,
    titleId: `${base}-title`,
    descriptionId: `${base}-description`,
    props,
  };
  return (
    <PopoverContext value={value}>
      {props.content === undefined && props.title === undefined ? (
        props.children
      ) : (
        <>
          <PopoverAnchor>{props.children}</PopoverAnchor>
          <PopoverContent>
            {props.title === undefined ? null : <PopoverTitle>{props.title}</PopoverTitle>}
            {props.content}
          </PopoverContent>
        </>
      )}
    </PopoverContext>
  );
}

/**
 * @internal Makes its first child element the trigger without a render prop:
 * a box-less wrapper takes the events, the element gets the ARIA attributes.
 */
export function PopoverAnchor({ children }: { readonly children?: ReactNode }): ReactElement {
  const { triggerRef, open, contentId, handlers } = usePopoverContext();
  const wrapper = useRef<HTMLSpanElement | null>(null);
  useLayoutEffect(() => {
    const el = (wrapper.current?.firstElementChild ?? null) as HTMLElement | null;
    triggerRef.current = el;
    if (!el) return;
    el.setAttribute('aria-haspopup', 'dialog');
    el.setAttribute('aria-expanded', String(open));
    if (open) el.setAttribute('aria-controls', contentId);
    else el.removeAttribute('aria-controls');
  });
  return (
    <span ref={wrapper} style={{ display: 'contents', ...(handlers.onContextMenu && NO_CALLOUT) }} {...handlers}>
      {children}
    </span>
  );
}

/** Props `Popover.Trigger` computes for its element (spread them in `render`). */
export type PopoverTriggerRenderProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  readonly ref: Ref<HTMLButtonElement>;
};

export interface PopoverTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Renders another element (a `Button`, a link) with the computed props. */
  readonly render?: ((props: PopoverTriggerRenderProps) => ReactElement) | undefined;
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}

/** Trigger and Close: a `<button type="button">` (or `render`) that proposes an open state. */
function popoverButton(ctx: PopoverContextValue, props: PopoverTriggerProps, part: 'trigger' | 'close', extra: object, ref: Ref<HTMLButtonElement>): ReactElement {
  const { render, ref: _ref, onClick, className, type, ...rest } = props;
  const own: TriggerHandlers = part === 'trigger' ? ctx.handlers : { onClick: (event) => ctx.setOpen(false, part, pressSource(event)) };
  const given = { ...rest, onClick } as unknown as Record<string, ((event: { defaultPrevented: boolean }) => void) | undefined>;
  const handlers: Record<string, unknown> = { onClick };
  for (const [name, handler] of Object.entries(own))
    handlers[name] = (event: { defaultPrevented: boolean }) => {
      given[name]?.(event);
      if (!event.defaultPrevented) (handler as (event: unknown) => void)(event);
    };
  const computed = {
    ...rest,
    ...extra,
    type: type ?? 'button',
    className: cx(`salmon-popover-${part}`, className),
    ref,
    ...handlers,
  } as PopoverTriggerRenderProps;
  return render ? render(computed) : <button {...computed} />;
}

/**
 * The element that toggles the popover: a `<button type="button">` with
 * `aria-haspopup="dialog"`, `aria-expanded` and, while open,
 * `aria-controls`. `render` swaps the element (`render={(p) => <Button {...p} />}`).
 */
export function PopoverTrigger(props: PopoverTriggerProps): ReactElement {
  const ctx = usePopoverContext();
  const ref = useMergedRef(props.ref, ctx.triggerRef as { current: HTMLButtonElement | null });
  const extra = { 'aria-haspopup': 'dialog', 'aria-expanded': ctx.open, 'aria-controls': ctx.open ? ctx.contentId : undefined, ...(ctx.handlers.onContextMenu && { style: { ...NO_CALLOUT, ...props.style } }) };
  return popoverButton(ctx, props, 'trigger', extra, ref);
}

/** `id` is reserved: the trigger's `aria-controls` points at it. */
export interface PopoverContentProps extends Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'id'> {
  readonly children?: ReactNode;
  /** The content element (`role="dialog"`). */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * The floating panel (`role="dialog"`, no `aria-modal`): mounted only while
 * open, in the top layer, positioned next to the trigger (or `anchor`).
 * Labelled by `Popover.Title` and described by `Popover.Description` when
 * they are rendered and no `aria-label` / `aria-labelledby` is given.
 */
export function PopoverContent(props: PopoverContentProps): ReactNode {
  return <PopoverSurface {...props} role="dialog" />;
}

/** @internal The panel of `Popover.Content` and `Popconfirm`. */
export function PopoverSurface(props: PopoverContentProps & { readonly role: 'dialog' | 'alertdialog' }): ReactNode {
  const ctx = usePopoverContext();
  const { children, className, style, ref, role, onPointerEnter, onPointerLeave, onFocus, ...rest } = props;
  const root = ctx.props;
  const own = ctx.contentRef;
  const wire: [string, string, boolean][] = [
    ['aria-labelledby', ctx.titleId, rest['aria-label'] !== undefined || rest['aria-labelledby'] !== undefined],
    ['aria-describedby', ctx.descriptionId, rest['aria-describedby'] !== undefined],
  ];
  // Point aria-labelledby / -describedby at the parts actually rendered (no dangling ids, no re-render).
  useLayoutEffect(() => {
    const el = own.current;
    if (el) for (const [name, partId, given] of wire) if (!given) el.querySelector(`[id="${partId}"]`) ? el.setAttribute(name, partId) : el.removeAttribute(name);
  });
  const setRef = useMergedRef(ref, own);
  if (!ctx.open) return null;
  const { main, cross } = splitOffset(root.offset, 8);
  const anchor = ctx.point ?? root.anchor ?? ctx.triggerRef;
  const { contentHandlers } = ctx;
  return (
    <Overlay
      {...rest}
      ref={setRef}
      id={ctx.contentId}
      role={role}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        contentHandlers.onPointerEnter?.(event);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        contentHandlers.onPointerLeave?.(event);
      }}
      onFocus={(event) => {
        onFocus?.(event);
        contentHandlers.onFocus?.(event);
      }}
      anchor={anchor}
      className={cx('salmon-popover', className)}
      style={root.color === undefined ? style : ({ '--salmon-popover-color': root.color, ...style } as CSSProperties)}
      data-color={root.color === undefined ? undefined : ''}
      data-arrow={root.arrow ? '' : undefined}
      placement={toPlacement(root.placement, 'bottom')}
      offset={main}
      crossOffset={cross}
      collisionBoundary={root.collisionBoundary}
      container={root.container}
      // At a pointer position the trigger is outside: a press on it closes.
      insideRefs={ctx.point ? [] : [ctx.triggerRef, root.anchor ?? ctx.triggerRef]}
      onDismiss={(reason, event) => ctx.setOpen(false, reason, event.type === 'pointerdown' ? 'pointer' : 'keyboard')}
      dismissOnOutsidePress={root.closeOnOutsidePress !== false}
      dismissOnEscape={root.closeOnEscape !== false}
      dismissOnFocusOutside={root.closeOnFocusOutside !== false}
      focus={{ autoFocus: ctx.passive ? false : (root.initialFocus ?? 'first'), tab: 'leave', restoreFocus: root.returnFocus !== false && (ctx.passive || ctx.triggerRef) }}
    >
      {children}
      {root.arrow ? <span className="salmon-popover-arrow" aria-hidden="true" /> : null}
    </Overlay>
  );
}

export interface PopoverTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  readonly ref?: Ref<HTMLHeadingElement> | undefined;
}

/** Heading of the popover (`<h2>`); labels the content. */
export function PopoverTitle(props: PopoverTitleProps): ReactElement {
  const ctx = usePopoverContext();
  const { className, ...rest } = props;
  return <h2 id={ctx.titleId} {...rest} className={cx('salmon-popover-title', className)} />;
}

export interface PopoverDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  readonly ref?: Ref<HTMLParagraphElement> | undefined;
}

/** Description of the popover (`<p>`); describes the content. */
export function PopoverDescription(props: PopoverDescriptionProps): ReactElement {
  const ctx = usePopoverContext();
  const { className, ...rest } = props;
  return <p id={ctx.descriptionId} {...rest} className={cx('salmon-popover-description', className)} />;
}

export type PopoverCloseRenderProps = PopoverTriggerRenderProps;

export interface PopoverCloseProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly render?: ((props: PopoverCloseRenderProps) => ReactElement) | undefined;
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}

/** A button that closes the popover (`reason: 'close'`); `render` swaps the element. */
export function PopoverClose(props: PopoverCloseProps): ReactElement {
  const ctx = usePopoverContext();
  return popoverButton(ctx, props, 'close', {}, props.ref as Ref<HTMLButtonElement>);
}

Popover.Trigger = PopoverTrigger;
Popover.Content = PopoverContent;
Popover.Title = PopoverTitle;
Popover.Description = PopoverDescription;
Popover.Close = PopoverClose;
