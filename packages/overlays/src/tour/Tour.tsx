'use client';

// Tour: a panel that walks through the elements of a page, one step at a
// time, over a mask with a hole at the element. Built on the internal overlay
// (top layer, placement, Escape, focus restore). The mask is a second
// top-layer element mounted before the panel and kept for the whole tour
// (transparent for a step without a mask), because the top layer stacks in
// the order its elements were shown.

import { use, useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactElement, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { Button, type ButtonBaseProps } from '@salmonui/buttons/button';
import { ConfigContext } from '@salmonui/core/internal/config';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { FOCUSABLE, focusableIn } from '@salmonui/core/internal/focusable';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { portalScopeOf } from '@salmonui/core/internal/modal-host';
import { Overlay, useHydrated, useTopLayer } from '@salmonui/core/internal/overlay';
import { isRtl, rectOf, viewportOf, type AnchorRect } from '@salmonui/core/internal/position';
import { toPlacement, type OverlayPlacement } from '../internal/placement.js';

/** `'center'` puts the panel over the middle of the target (without a target, of the screen). */
export type TourPlacement = OverlayPlacement | 'center';

/** `'primary'` fills the panel with the primary color. */
export type TourTone = 'neutral' | 'primary';

/** An element, a ref to one, or a getter read when the step shows. */
export type TourTarget = Element | RefObject<Element | null> | (() => Element | null | undefined) | null;

export interface TourLocaleText {
  /** Default `"Previous"`. */
  readonly previous: string;
  /** Default `"Next"`. */
  readonly next: string;
  /** The next button of the last step. Default `"Done"`. */
  readonly finish: string;
  /** Close button label. Default `"Close"`. */
  readonly close: string;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly tour?: Partial<TourLocaleText> | undefined;
  }
}

/** Built-in English text. */
export const TOUR_DEFAULT_LOCALE_TEXT: TourLocaleText = /* @__PURE__ */ Object.freeze({
  previous: 'Previous',
  next: 'Next',
  finish: 'Done',
  close: 'Close',
});

/** The space between the target and the edge of the hole, and the hole's corner radius, in px. */
export interface TourGap {
  /** One number, or `[inline, block]`. Default 6. */
  readonly offset?: number | readonly [number, number] | undefined;
  /** Default the theme's `md` radius. */
  readonly radius?: number | undefined;
}

/** `false` shows no mask and leaves the presses on the page; an object styles the mask. */
export type TourMask = boolean | { readonly color?: string | undefined; readonly className?: string | undefined; readonly style?: CSSProperties | undefined };

/** Props of a step's button: `children` is its label; `preventDefault()` in `onClick` keeps the step. */
export type TourButtonProps = Omit<ButtonBaseProps, 'iconOnly' | 'render' | 'floating' | 'floatingScope'>;

export interface TourProgress {
  /** Index of the step shown, from 0. */
  readonly step: number;
  readonly count: number;
}

export interface TourStep {
  /** The element to point at. Without one the panel is centered on the screen. */
  readonly target?: TourTarget | undefined;
  readonly title?: ReactNode;
  readonly description?: ReactNode;
  /** An image or video above the title. */
  readonly cover?: ReactNode;
  /** Text of the previous button and its other Button props. */
  readonly previousButton?: TourButtonProps | undefined;
  /** Text of the next (or finish) button and its other Button props. */
  readonly nextButton?: TourButtonProps | undefined;
  /** The step's own value of the Tour prop of the same name. */
  readonly placement?: TourPlacement | undefined;
  readonly arrow?: boolean | undefined;
  readonly mask?: TourMask | undefined;
  readonly gap?: TourGap | undefined;
  readonly tone?: TourTone | undefined;
  readonly closeButton?: boolean | undefined;
  readonly closeIcon?: ReactNode;
  readonly targetInteraction?: boolean | undefined;
  readonly scrollIntoView?: boolean | ScrollIntoViewOptions | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
}

export type TourOpenChangeReason = 'finish' | 'close' | 'escape';

/** Second argument of `onOpenChange`. */
export interface TourOpenChangeEvent {
  readonly reason: TourOpenChangeReason;
  /** Index of the step the tour closed on. */
  readonly step: number;
}

export interface TourProps {
  readonly steps: readonly TourStep[];
  readonly open?: boolean | undefined;
  /** Applied after hydration, so server and client markup stay identical. */
  readonly defaultOpen?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean, event: TourOpenChangeEvent) => void) | undefined;
  /** Index of the step shown. Uncontrolled, every opening starts at `defaultStep`. */
  readonly step?: number | undefined;
  readonly defaultStep?: number | undefined;
  readonly onStepChange?: ((step: number) => void) | undefined;
  /** The last step was confirmed; `onOpenChange` follows with `reason: 'finish'`. */
  readonly onFinish?: (() => void) | undefined;
  /** Default `'bottom'`; flips and shifts to stay on the screen. */
  readonly placement?: TourPlacement | undefined;
  /** An arrow pointing at the target. Default true. */
  readonly arrow?: boolean | undefined;
  /** Default true. */
  readonly mask?: TourMask | undefined;
  readonly gap?: TourGap | undefined;
  /** Default `'neutral'`. */
  readonly tone?: TourTone | undefined;
  /** Default true. */
  readonly closeButton?: boolean | undefined;
  readonly closeIcon?: ReactNode;
  /** The target can be used through the hole of the mask. Default true. */
  readonly targetInteraction?: boolean | undefined;
  /** Scrolls the target into view when its step shows; an object sets the options. Default true. */
  readonly scrollIntoView?: boolean | ScrollIntoViewOptions | undefined;
  /**
   * The page does not scroll while the tour is open; the tour still scrolls to its targets.
   * Default true, false with a `container` other than `document.body`.
   */
  readonly lockScroll?: boolean | undefined;
  /** Escape closes the tour and the arrow keys press the previous and next buttons. Default true. */
  readonly keyboard?: boolean | undefined;
  /** Replaces the dots. */
  readonly renderIndicators?: ((progress: TourProgress) => ReactNode) | undefined;
  /** Replaces the buttons; `defaultActions` are the built-in ones. */
  readonly renderActions?: ((defaultActions: ReactNode, progress: TourProgress) => ReactNode) | undefined;
  /** Portal target. Default the open modal dialog or `ThemeProvider` scope the Tour is in, else `document.body`. */
  readonly container?: Element | null | undefined;
  readonly localeText?: Partial<TourLocaleText> | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
}

const cx = (base: string, ...extra: (string | undefined)[]): string => [base, ...extra].filter(Boolean).join(' ');

const CLOSE_ICON = (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true" focusable="false">
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
);

const resolveTarget = (target: TourTarget | undefined): Element | null => (typeof target === 'function' ? target() : target && 'current' in target ? target.current : target) ?? null;

/** Open tours per document and what the first one replaced on its root element. */
const scrollLocks = new WeakMap<Document, { count: number; readonly overflow: string; readonly gutter: string; readonly guard: ReturnType<typeof touchScrollGuard> }>();

/**
 * iOS Safari scrolls the page in spite of `overflow: hidden` (with its toolbars collapsed or the
 * keyboard open), so a touch move that no scroll container under the finger can use is cancelled.
 * Pinch zoom, panning a zoomed page and sliders keep their moves.
 */
function touchScrollGuard(doc: Document): { readonly start: (event: TouchEvent) => void; readonly move: (event: TouchEvent) => void } {
  let x = 0;
  let y = 0;
  return {
    start({ touches: [touch] }) {
      if (touch) ({ clientX: x, clientY: y } = touch);
    },
    move(event) {
      const [touch] = event.touches;
      const from = event.composedPath()[0] as Element;
      if (!touch || !event.cancelable || event.touches.length > 1 || (doc.defaultView?.visualViewport?.scale ?? 1) > 1 || from.matches?.('input[type="range"]')) return;
      const dx = x - touch.clientX;
      const dy = y - touch.clientY;
      const across = Math.abs(dx) > Math.abs(dy);
      for (let el: Element | null = from.nodeType === 1 ? from : from.parentElement; el && el !== doc.body && el !== doc.documentElement; el = el.parentElement ?? (el.getRootNode() as ShadowRoot).host ?? null) {
        const room = across ? el.scrollWidth - el.clientWidth : el.scrollHeight - el.clientHeight;
        if (room < 1) continue;
        const { overflowX, overflowY } = getComputedStyle(el);
        if (!/auto|scroll/.test(across ? overflowX : overflowY)) continue;
        // Right to left, `scrollLeft` runs from -room to 0.
        const at = across ? el.scrollLeft + (isRtl(el) ? room : 0) : el.scrollTop;
        if ((across ? dx : dy) > 0 ? at < room - 1 : at > 1) return;
      }
      event.preventDefault();
    },
  };
}

/** Stops the page from scrolling until the returned function runs. */
function lockPageScroll(doc: Document): () => void {
  const root = doc.documentElement;
  const { style } = root;
  const lock = scrollLocks.get(doc) ?? { count: 0, overflow: style.overflow, gutter: style.scrollbarGutter, guard: touchScrollGuard(doc) };
  scrollLocks.set(doc, lock);
  if (lock.count++ === 0) {
    // The room of a visible scrollbar stays, so the page keeps its width.
    if ((doc.defaultView?.innerWidth ?? 0) > root.clientWidth) style.scrollbarGutter = 'stable';
    style.overflow = 'hidden';
    doc.addEventListener('touchstart', lock.guard.start, { passive: true, capture: true });
    doc.addEventListener('touchmove', lock.guard.move, { passive: false, capture: true });
  }
  return () => {
    if (--lock.count > 0) return;
    scrollLocks.delete(doc);
    doc.removeEventListener('touchstart', lock.guard.start, true);
    doc.removeEventListener('touchmove', lock.guard.move, true);
    style.overflow = lock.overflow;
    style.scrollbarGutter = lock.gutter;
  };
}

/** A guided tour (`.salmon-tour`, `role="dialog"`). Renders nothing in place, and nothing while closed. */
export function Tour(props: TourProps): ReactNode {
  const { steps, open: openProp, defaultOpen, onOpenChange } = props;
  const [open, setOpen] = useControllableState<boolean, [TourOpenChangeEvent]>(openProp, defaultOpen ?? false, onOpenChange, 'Tour open');
  const hydrated = useHydrated();
  const [scope, setScope] = useState<Element | null>(null);
  const config = use(ConfigContext);
  const marker = useCallback((el: Element | null) => {
    if (el) setScope(portalScopeOf(el, config));
    // The marker is placed once: the panel keeps its place while the tour is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (!open || !hydrated || steps.length === 0) return null;
  // The marker finds the dialog or theme scope around the Tour; a portal target must not change
  // between steps, or the panel would mount again.
  const container = props.container ?? scope;
  return (
    <>
      <template ref={marker} />
      {container ? <TourSurface {...props} container={container} lockScroll={props.lockScroll ?? (props.container == null || props.container === container.ownerDocument.body)} close={(reason, step) => setOpen(false, Object.freeze({ reason, step }))} /> : null}
    </>
  );
}

interface BackdropProps {
  readonly container: Element;
  readonly target: Element | null;
  readonly mask: TourMask;
  readonly gapX: number;
  readonly gapY: number;
  readonly radius: number | undefined;
  readonly interactive: boolean;
}

/**
 * The mask: a blocker that takes the presses and a hole whose shadow is the
 * backdrop. A component of its own, rendered before the panel, so its layout
 * effects run first and the panel enters the top layer above it.
 */
function TourBackdrop({ container, target, mask, gapX, gapY, radius, interactive }: BackdropProps): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null);
  const { color, className, style } = typeof mask === 'object' ? mask : {};
  useTopLayer(ref);
  // The hole follows the target: one read, then writes on the mask, never React state.
  useLayoutEffect(() => {
    const el = ref.current;
    const win = el?.ownerDocument.defaultView;
    if (!el || !win) return;
    const place = (): void => {
      const box = target?.getBoundingClientRect();
      const [x, y, width, height]: readonly [number, number, number, number] = box ? [box.left - gapX, box.top - gapY, box.width + 2 * gapX, box.height + 2 * gapY] : [0, 0, 0, 0];
      for (const [name, value] of Object.entries({ x, y, width, height })) el.style.setProperty(`--salmon-tour-${name}`, `${value}px`);
    };
    place();
    if (!target) return;
    let frame = 0;
    const schedule = (): void => {
      frame ||= win.requestAnimationFrame(() => {
        frame = 0;
        place();
      });
    };
    win.addEventListener('resize', schedule);
    win.addEventListener('scroll', schedule, { passive: true, capture: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(target);
    return () => {
      win.cancelAnimationFrame(frame);
      win.removeEventListener('resize', schedule);
      win.removeEventListener('scroll', schedule, { capture: true });
      observer.disconnect();
    };
  }, [target, gapX, gapY]);
  const variables = { '--salmon-tour-mask-color': color, '--salmon-tour-radius': radius === undefined ? undefined : `${radius}px` } as CSSProperties;
  return createPortal(
    <div
      ref={ref}
      className={cx('salmon-tour-mask', className)}
      style={{ ...variables, ...style }}
      data-masked={mask === false ? undefined : ''}
      data-target={target ? '' : undefined}
      data-interactive={interactive && target ? '' : undefined}
      aria-hidden="true"
    >
      <div className="salmon-tour-blocker" />
      <div className="salmon-tour-hole" />
    </div>,
    container,
  );
}

interface SurfaceProps extends TourProps {
  readonly container: Element;
  readonly lockScroll: boolean;
  readonly close: (reason: TourOpenChangeReason, step: number) => void;
}

/** The open tour. Mounted per opening, so an uncontrolled step starts over. */
function TourSurface(props: SurfaceProps): ReactElement {
  const { steps, container, lockScroll, close, onFinish, renderIndicators, renderActions, keyboard = true } = props;
  const [index, setIndex] = useControllableState(props.step, props.defaultStep ?? 0, props.onStepChange, 'Tour step');
  const count = steps.length;
  const step = Math.min(Math.max(0, index), count - 1);
  const current = steps[step] as TourStep;
  const text: TourLocaleText = { ...TOUR_DEFAULT_LOCALE_TEXT, ...useLocaleText('tour', props.localeText) };
  const id = useId();
  const panel = useRef<HTMLDivElement | null>(null);

  // Refs and getters are read after each commit; the state changes only with the element.
  const [target, setTarget] = useState<Element | null>(null);
  useLayoutEffect(() => {
    setTarget(resolveTarget(current.target));
  });

  const maskOption = current.mask ?? props.mask ?? true;
  const masked = maskOption !== false;
  const interactive = current.targetInteraction ?? props.targetInteraction ?? true;
  const { offset: gapOffset = 6, radius } = current.gap ?? props.gap ?? {};
  const [gapX, gapY]: readonly [number, number] = typeof gapOffset === 'number' ? [gapOffset, gapOffset] : gapOffset;
  const tone = current.tone ?? props.tone ?? 'neutral';
  const placement = current.placement ?? props.placement ?? 'bottom';
  const centered = !target || placement === 'center';
  const arrow = !centered && (current.arrow ?? props.arrow ?? true);
  const closable = current.closeButton ?? props.closeButton ?? true;

  useLayoutEffect(() => (lockScroll ? lockPageScroll(container.ownerDocument) : undefined), [lockScroll, container]);

  // The middle of the target or the screen, as a point the panel is placed below at half its height up.
  const center = useCallback((): AnchorRect | null => {
    const el = panel.current;
    if (!el) return null;
    const box = target ? rectOf(target) : { left: 0, top: 0, ...viewportOf(el.ownerDocument) };
    return { left: box.left + box.width / 2, top: box.top + (box.height - el.offsetHeight) / 2, width: 0, height: 0 };
  }, [target]);

  // The effect also runs before `target` has caught up with a new step, so it resolves the step's own.
  const reveal = useRef<{ target: TourTarget | undefined; options: boolean | ScrollIntoViewOptions }>(null as never);
  useLayoutEffect(() => {
    reveal.current = { target: current.target, options: current.scrollIntoView ?? props.scrollIntoView ?? true };
  });
  useEffect(() => {
    const { options } = reveal.current;
    const el = resolveTarget(reveal.current.target);
    if (!el || options === false) return;
    if (typeof options === 'object') {
      el.scrollIntoView(options);
      return;
    }
    // `nearest` leaves a visible target alone and reveals one inside a scrolled container;
    // one off the screen goes to the middle, with room for the panel.
    const box = rectOf(el);
    const view = viewportOf(el.ownerDocument);
    const visible = box.top >= 0 && box.left >= 0 && box.top + box.height <= view.height && box.left + box.width <= view.width;
    el.scrollIntoView({ block: visible ? 'nearest' : 'center', inline: 'nearest' });
  }, [target, step]);

  // The button that had focus may be gone in the new step.
  useEffect(() => {
    const el = panel.current;
    const active = el?.ownerDocument.activeElement;
    if (el && (!active || active === el.ownerDocument.body)) el.focus({ preventScroll: true });
  }, [step]);

  // Under a mask Tab stays in the panel and, while it can be used, the target.
  useEffect(() => {
    if (!masked) return;
    const doc = container.ownerDocument;
    const onKeyDown = (event: globalThis.KeyboardEvent): void => {
      const el = panel.current;
      const active = doc.activeElement;
      if (event.key !== 'Tab' || event.defaultPrevented || !el) return;
      const reachable = interactive ? target : null;
      // A popup opened from the panel or the target keeps its own Tab order.
      if (active && active !== doc.body && !el.contains(active) && !reachable?.contains(active)) return;
      const stops = focusableIn(el);
      if (reachable) stops.push(...(reachable.matches(FOCUSABLE) ? [reachable as HTMLElement] : []), ...focusableIn(reachable));
      event.preventDefault();
      if (stops.length === 0) return;
      const at = stops.indexOf(active as HTMLElement);
      const next = event.shiftKey ? (at <= 0 ? stops.length - 1 : at - 1) : (at + 1) % stops.length;
      stops[next]?.focus();
    };
    doc.addEventListener('keydown', onKeyDown);
    return () => doc.removeEventListener('keydown', onKeyDown);
  }, [container, masked, interactive, target]);

  const move = (to: number): void => {
    if (to < 0) return;
    if (to < count) setIndex(to);
    else {
      onFinish?.();
      close('finish', step);
    }
  };
  const onArrowKey = (event: KeyboardEvent<HTMLDivElement>): void => {
    const from = event.target as HTMLElement;
    if (!keyboard || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    // Keys of a field or a media player in the content, and of a popup portaled from it, are theirs.
    const widget = from.closest('input,select,textarea,video,audio,[role]:not([role="dialog"])');
    if (!event.currentTarget.contains(from) || from.isContentEditable || event.currentTarget.contains(widget)) return;
    const to = step + ((event.key === 'ArrowRight') !== isRtl(event.currentTarget) ? 1 : -1);
    if (to < 0 || to >= count) return;
    event.preventDefault();
    // Through the button, so its `onClick` can keep the step; `renderActions` may have left it out.
    const control = (to > step ? nextRef : previousRef).current;
    if (control) control.click();
    else setIndex(to);
  };

  const previousRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const setPreviousRef = useMergedRef(current.previousButton?.ref, previousRef);
  const setNextRef = useMergedRef(current.nextButton?.ref, nextRef);
  const button = (own: TourButtonProps | undefined, label: string, to: number, defaults: TourButtonProps): ReactElement => (
    <Button
      size="sm"
      disabled={false}
      {...defaults}
      {...own}
      ref={to > step ? setNextRef : setPreviousRef}
      onClick={(event) => {
        own?.onClick?.(event);
        if (!event.defaultPrevented) move(to);
      }}
    >
      {own?.children ?? label}
    </Button>
  );
  const actions = (
    <>
      {step > 0 ? button(current.previousButton, text.previous, step - 1, { variant: 'outline' }) : null}
      {button(current.nextButton, step === count - 1 ? text.finish : text.next, step + 1, { tone: 'primary' })}
    </>
  );
  const progress: TourProgress = { step, count };

  return (
    <>
      <TourBackdrop container={container} target={target} mask={maskOption} gapX={gapX} gapY={gapY} radius={radius} interactive={interactive} />
      <Overlay
        ref={panel}
        container={container}
        anchor={target && !centered ? target : center}
        placement={centered ? 'bottom' : toPlacement(placement, 'bottom')}
        offset={centered ? 0 : Math.max(gapX, gapY) + 10}
        flip={!centered}
        role="dialog"
        tabIndex={-1}
        aria-modal={masked && !(interactive && target) ? true : undefined}
        aria-labelledby={current.title == null ? undefined : `${id}-title`}
        aria-describedby={current.description == null ? undefined : `${id}-description`}
        className={cx('salmon-tour', props.className, current.className)}
        style={{ ...props.style, ...current.style }}
        data-tone={tone}
        data-centered={centered ? '' : undefined}
        onKeyDown={onArrowKey}
        onDismiss={() => close('escape', step)}
        dismissOnOutsidePress={false}
        dismissOnEscape={keyboard}
        dismissOnFocusOutside={false}
        focus={{ autoFocus: 'container' }}
      >
        <div className="salmon-tour-content">
          {closable ? (
            <button type="button" className="salmon-tour-close" aria-label={text.close} onClick={() => close('close', step)}>
              {current.closeIcon ?? props.closeIcon ?? CLOSE_ICON}
            </button>
          ) : null}
          <div className="salmon-tour-body" aria-live="polite">
            {current.cover == null ? null : <div className="salmon-tour-cover">{current.cover}</div>}
            {current.title == null ? null : (
              <h2 id={`${id}-title`} className="salmon-tour-title">
                {current.title}
              </h2>
            )}
            {current.description == null ? null : (
              <div id={`${id}-description`} className="salmon-tour-description">
                {current.description}
              </div>
            )}
          </div>
          <div className="salmon-tour-footer">
            {renderIndicators ? (
              renderIndicators(progress)
            ) : count > 1 ? (
              <div className="salmon-tour-indicators" role="img" aria-label={`${step + 1} / ${count}`}>
                {steps.map((_, i) => (
                  <span key={i} className="salmon-tour-indicator" data-current={i === step ? '' : undefined} />
                ))}
              </div>
            ) : null}
            <div className="salmon-tour-actions">{renderActions ? renderActions(actions, progress) : actions}</div>
          </div>
        </div>
        {arrow ? <span className="salmon-tour-arrow" aria-hidden="true" /> : null}
      </Overlay>
    </>
  );
}
