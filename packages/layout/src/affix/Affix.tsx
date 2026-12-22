'use client';

// Affix: keeps its content in view at the top or bottom edge of the window or
// of a scroll container. The positioning is `position: sticky`, so it works
// in the server HTML and costs nothing while scrolling. Sticky cannot leave a
// scrolling ancestor below the chosen container, nor a parent as tall as the
// content; there (`strategy="auto"`) the content becomes `position: fixed`
// over a root that keeps its place and size. The affixed state is a data
// attribute and a callback, never React state, so scrolling renders nothing.

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactElement, type ReactNode, type Ref, type RefObject } from 'react';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';

/** The scrolling element: a ref, or a getter read after mount. */
export type AffixScrollContainer = RefObject<Element | null> | (() => Element | null | undefined);

export type AffixStrategy = 'auto' | 'sticky' | 'fixed';

export interface AffixProps extends HTMLAttributes<HTMLDivElement> {
  readonly children?: ReactNode;
  /** Distance in px from the top edge while affixed. Default 0, or none with only `offsetBottom`. */
  readonly offsetTop?: number | undefined;
  /** Distance in px from the bottom edge while affixed. */
  readonly offsetBottom?: number | undefined;
  /** The scrolling element to stay in, an ancestor of the Affix. Default the window. */
  readonly scrollContainer?: AffixScrollContainer | undefined;
  /**
   * `'sticky'` is CSS only and stays within the parent element; `'fixed'`
   * measures on scroll and leaves the parent. `'auto'` (default) is sticky,
   * or fixed where sticky cannot work: another scrolling ancestor in
   * between, or a parent no taller than the content.
   */
  readonly strategy?: AffixStrategy | undefined;
  /** The content became affixed or returned to its place. */
  readonly onAffixedChange?: ((affixed: boolean) => void) | undefined;
  /** The root element. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

type Edge = 'top' | 'bottom';

const px = (value: string): number => parseFloat(value) || 0;

/** Whether `position: sticky` on `root` can follow `container` (null: the window). */
function canStick(root: HTMLElement, container: Element | null): boolean {
  const { body, documentElement } = root.ownerDocument;
  const parent = root.parentElement;
  for (let el = parent; el !== container; el = el.parentElement) {
    // The page's own scrolling is the window's; a container that is no ancestor cannot be stuck to.
    if (!el || el === body || el === documentElement) {
      if (container) return false;
      break;
    }
    if (!/visible|clip/.test(getComputedStyle(el).overflowY)) return false;
  }
  if (!parent || parent === container || parent === body) return true;
  const style = getComputedStyle(parent);
  return parent.clientHeight - px(style.paddingTop) - px(style.paddingBottom) > root.offsetHeight + 1;
}

/** Keeps its content in view while the page or a container scrolls (`.salmon-affix`, `data-affixed="top" | "bottom"` while affixed). */
export function Affix(props: AffixProps): ReactElement {
  const { children, offsetTop, offsetBottom, scrollContainer, strategy = 'auto', onAffixedChange, className, style, ref, ...rest } = props;
  const top = offsetTop ?? (offsetBottom === undefined ? 0 : undefined);
  const root = useRef<HTMLDivElement | null>(null);
  const content = useRef<HTMLDivElement | null>(null);
  const setRef = useMergedRef(ref, root);
  const [unstickable, setUnstickable] = useState(false);
  const fixed = strategy === 'fixed' || (strategy === 'auto' && unstickable);
  const latest = useRef({ scrollContainer, onAffixedChange });
  useLayoutEffect(() => {
    latest.current = { scrollContainer, onAffixedChange };
  });
  const edge = useRef<Edge | null>(null);

  // A passive effect: the ref of an ancestor container is attached after this component's layout effects.
  useEffect(() => {
    const el = root.current;
    const inner = content.current;
    const win = el?.ownerDocument.defaultView;
    if (!el || !inner || !win) return;
    const source = latest.current.scrollContainer;
    const container = (typeof source === 'function' ? source() : source?.current) ?? null;
    if (strategy === 'auto' && !fixed && !canStick(el, container)) {
      setUnstickable(true);
      return;
    }
    const page = el.ownerDocument.documentElement;

    const commit = (next: Edge | null): void => {
      if (next === edge.current) return;
      const changed = (next === null) !== (edge.current === null);
      edge.current = next;
      if (next) el.dataset['affixed'] = next;
      else delete el.dataset['affixed'];
      if (changed) latest.current.onAffixedChange?.(next !== null);
    };
    const edgeOf = (start: number, end: number, viewStart: number, viewEnd: number): Edge | null =>
      top !== undefined && start < viewStart + top - 0.5 ? 'top' : offsetBottom !== undefined && end > viewEnd - offsetBottom + 0.5 ? 'bottom' : null;
    const viewTop = (): number => (container ? container.getBoundingClientRect().top + container.clientTop : 0);
    const scrolled = (): number => (container ? container.scrollTop : win.scrollY);

    // Sticky: the unaffixed place in the scrolled content is measured once per layout change; a scroll reads only the offset.
    let place = 0;
    let height = 0;
    let padding: readonly [number, number] = [0, 0];
    const measure = (): void => {
      if (fixed) return;
      el.dataset['measure'] = '';
      const rect = el.getBoundingClientRect();
      delete el.dataset['measure'];
      place = rect.top - viewTop() + scrolled();
      height = rect.height;
      // Browsers stick inside the container's padding.
      const style = container && getComputedStyle(container);
      padding = style ? [px(style.paddingTop), px(style.paddingBottom)] : [0, 0];
    };
    const update = (): void => {
      const viewHeight = (container ?? page).clientHeight;
      if (!fixed) {
        const start = place - scrolled();
        commit(edgeOf(start, start + height, padding[0], viewHeight - padding[1]));
        return;
      }
      const rect = el.getBoundingClientRect();
      const view = viewTop();
      const size = inner.offsetHeight;
      const next = edgeOf(rect.top, rect.top + size, view, view + viewHeight);
      if (next) {
        const y = next === 'top' ? view + top! : view + viewHeight - offsetBottom! - size;
        Object.assign(inner.style, { position: 'fixed', top: `${y}px`, left: `${rect.left}px`, width: `${rect.width}px` });
        el.style.minHeight = `${size}px`;
      } else release();
      commit(next);
    };
    const release = (): void => {
      Object.assign(inner.style, { position: '', top: '', left: '', width: '' });
      el.style.minHeight = '';
    };

    let frame = 0;
    const onScroll = (): void => {
      frame ||= win.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    const onLayout = (): void => {
      measure();
      update();
    };
    onLayout();
    // Fixed content follows every scrolling ancestor; sticky content only its container.
    const scroller: EventTarget = fixed || !container ? win : container;
    scroller.addEventListener('scroll', onScroll, { passive: true, capture: fixed });
    win.addEventListener('resize', onLayout);
    // Content that changes size above the Affix changes an ancestor or a child of the container.
    const observer = new ResizeObserver(onLayout);
    observer.observe(inner);
    for (let a = el.parentElement; a; a = a === container ? null : a.parentElement) observer.observe(a);
    if (container) for (const child of container.children) observer.observe(child);
    return () => {
      win.cancelAnimationFrame(frame);
      scroller.removeEventListener('scroll', onScroll, { capture: fixed });
      win.removeEventListener('resize', onLayout);
      observer.disconnect();
      release();
    };
  }, [top, offsetBottom, strategy, fixed]);

  const inset = { '--salmon-affix-top': top === undefined ? undefined : `${top}px`, '--salmon-affix-bottom': offsetBottom === undefined ? undefined : `${offsetBottom}px` } as CSSProperties;
  return (
    <div {...rest} ref={setRef} className={className ? `salmon-affix ${className}` : 'salmon-affix'} style={{ ...inset, ...style }} data-strategy={fixed ? 'fixed' : 'sticky'}>
      <div ref={content} className="salmon-affix-content">
        {children}
      </div>
    </div>
  );
}
