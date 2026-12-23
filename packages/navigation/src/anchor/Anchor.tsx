'use client';

// Anchor: links to the sections of the page, with the one being read marked
// (a scrollspy). A `<nav>` of plain links: without JavaScript they are
// ordinary fragment links. A press scrolls the container itself (smoothly
// unless the user prefers reduced motion), so offsets apply and a router is
// not involved. Staying in view is `position: sticky`.

import { Children, Fragment, isValidElement, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type MouseEvent, type ReactElement, type ReactNode, type Ref, type RefObject } from 'react';
import { pressSource, type PressSource } from '@salmonui/core/internal/press';

/** What a press writes to the browser history: a new entry, the current one, or nothing. */
export type AnchorHistory = 'push' | 'replace' | 'none';

/** The scrolling element: a ref, or a getter read after mount. */
export type AnchorScrollContainer = RefObject<Element | null> | (() => Element | null | undefined);

export interface AnchorItem {
  /** `#id` of a section. Any other URL is an ordinary link and never the current one. */
  readonly href: string;
  readonly label: ReactNode;
  /** React key; default `href`. */
  readonly key?: string | number | undefined;
  /** Nested sections (`orientation="vertical"` only). */
  readonly items?: readonly AnchorItem[] | undefined;
  /** Link target (`_blank`): the browser follows the link. */
  readonly target?: string | undefined;
  /** Replaces the Anchor's `targetOffset` for this section. */
  readonly targetOffset?: number | undefined;
  /** Replaces the Anchor's `history` for this link. */
  readonly history?: AnchorHistory | undefined;
  readonly className?: string | undefined;
}

/** `AnchorLink` (`Anchor.Link`): one `AnchorItem` as an element. */
export interface AnchorLinkProps extends Omit<AnchorItem, 'items' | 'key'> {
  /** Nested `Anchor.Link` elements, the `items` of this one. */
  readonly children?: ReactNode;
}

/** `onItemClick` event. `preventDefault()` cancels the scroll and the navigation. */
export interface AnchorItemClickEvent {
  readonly item: AnchorItem;
  readonly href: string;
  readonly source: PressSource;
  readonly defaultPrevented: boolean;
  preventDefault(): void;
}

export interface AnchorProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** The links as data; wins over `children`. */
  readonly items?: readonly AnchorItem[] | undefined;
  /** `Anchor.Link` elements (fragments and arrays are flattened). */
  readonly children?: ReactNode;
  /** Default `'vertical'`. */
  readonly orientation?: 'vertical' | 'horizontal' | undefined;
  /** The scrolling element of the sections. Default the window. */
  readonly scrollContainer?: AnchorScrollContainer | undefined;
  /** Stays in view (`position: sticky`) within its parent. Default true. */
  readonly sticky?: boolean | undefined;
  /** Distance in px from the top edge while stuck. Default 0. */
  readonly offsetTop?: number | undefined;
  /** Distance in px between the top edge and a section scrolled to. Default `offsetTop`. */
  readonly targetOffset?: number | undefined;
  /** A section becomes current this many px before it reaches `targetOffset`. Default 5. */
  readonly bounds?: number | undefined;
  /** The line beside the current link. Default true. */
  readonly indicator?: boolean | undefined;
  /** Default `'push'`. */
  readonly history?: AnchorHistory | undefined;
  /** Chooses the marked `href` from the one the scroll position gives (null: above the first section). A pure function, called in render. */
  readonly getActiveHref?: ((href: string | null) => string | null) | undefined;
  /** The scroll position or a press moved to another section (null: above the first one). */
  readonly onActiveChange?: ((href: string | null) => void) | undefined;
  readonly onItemClick?: ((event: AnchorItemClickEvent) => void) | undefined;
  /** The `<nav>`. */
  readonly ref?: Ref<HTMLElement> | undefined;
}

const cx = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

const flatten = (items: readonly AnchorItem[], nested: boolean): AnchorItem[] => items.flatMap((item) => (nested && item.items ? [item, ...flatten(item.items, nested)] : [item]));

/** The `items` form of the `Anchor.Link` elements. Reads props only: a client reference from a server component has another `type`. */
function itemsOf(children: ReactNode, out: AnchorItem[] = []): AnchorItem[] {
  for (const child of Children.toArray(children)) {
    if (!isValidElement<AnchorLinkProps>(child)) continue;
    if (child.type === Fragment) {
      itemsOf(child.props.children, out);
      continue;
    }
    const { children: nested, ...item } = child.props;
    // The element keys of two fragments can repeat, hence the `href`.
    out.push({ ...item, key: `${child.key}:${item.href}`, items: nested ? itemsOf(nested) : undefined });
  }
  return out;
}

/** The section an `href` of this page points at. */
function sectionOf(doc: Document, href: string): HTMLElement | null {
  const page = doc.location;
  let url: URL;
  try {
    url = new URL(href, page.href);
  } catch {
    return null;
  }
  if (url.hash.length < 2 || url.origin !== page.origin || url.pathname !== page.pathname || url.search !== page.search) return null;
  const id = url.hash.slice(1);
  try {
    return doc.getElementById(decodeURIComponent(id)) ?? doc.getElementById(id);
  } catch {
    // A stray `%` in the id.
    return doc.getElementById(id);
  }
}

/** The container's visible top edge in viewport coordinates. */
const edgeOf = (container: Element | null): number => (container ? container.getBoundingClientRect().top + container.clientTop : 0);

/** Moves the focus start to the section, as a fragment navigation does. */
function focusSection(section: HTMLElement): void {
  if (!section.hasAttribute('tabindex')) {
    section.tabIndex = -1;
    section.addEventListener('blur', () => section.removeAttribute('tabindex'), { once: true });
  }
  section.focus({ preventScroll: true });
}

/** In-page navigation (`.salmon-anchor`): the link of the section being read has `aria-current="location"`. Name it with `aria-label`. */
export function Anchor(props: AnchorProps): ReactElement {
  const {
    items: data,
    children,
    orientation = 'vertical',
    scrollContainer,
    sticky = true,
    offsetTop = 0,
    targetOffset = offsetTop,
    bounds = 5,
    indicator = true,
    history = 'push',
    getActiveHref,
    onActiveChange,
    onItemClick,
    className,
    style,
    ref,
    ...rest
  } = props;
  const vertical = orientation === 'vertical';
  const list = useRef<HTMLUListElement | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const items = data ?? itemsOf(children);
  const flat = flatten(items, vertical);
  const latest = useRef({ flat, scrollContainer, targetOffset, bounds, onActiveChange, active });
  useLayoutEffect(() => {
    latest.current = { flat, scrollContainer, targetOffset, bounds, onActiveChange, active: latest.current.active };
  });
  // A press marks its link until the scroll it started settles, so the links in between do not flash
  // and a section too short to reach the edge stays marked.
  const lock = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hold = useCallback((): void => {
    clearTimeout(lock.current);
    lock.current = setTimeout(() => {
      lock.current = undefined;
    }, 150);
  }, []);

  const activate = useCallback((href: string | null): void => {
    const l = latest.current;
    if (href === l.active) return;
    l.active = href;
    setActive(href);
    l.onActiveChange?.(href);
  }, []);

  const container = useCallback((): Element | null => {
    const source = latest.current.scrollContainer;
    return (typeof source === 'function' ? source() : source?.current) ?? null;
  }, []);

  const sections = flat.map((item) => item.href).join('\n');
  // A passive effect: the ref of an ancestor container is attached after this component's layout effects.
  useEffect(() => {
    const doc = list.current?.ownerDocument;
    const win = doc?.defaultView;
    if (!doc || !win) return;
    const scroller = container();
    const update = (): void => {
      const l = latest.current;
      const edge = edgeOf(scroller);
      let href: string | null = null;
      let nearest = -Infinity;
      for (const item of l.flat) {
        const top = sectionOf(doc, item.href)?.getBoundingClientRect().top;
        if (top === undefined || top > edge + (item.targetOffset ?? l.targetOffset) + l.bounds || top < nearest) continue;
        nearest = top;
        href = item.href;
      }
      activate(href);
    };
    let frame = 0;
    const onScroll = (): void => {
      if (lock.current !== undefined) hold();
      else
        frame ||= win.requestAnimationFrame(() => {
          frame = 0;
          if (lock.current === undefined) update();
        });
    };
    if (lock.current === undefined) update();
    const target: EventTarget = scroller ?? win;
    target.addEventListener('scroll', onScroll, { passive: true });
    win.addEventListener('resize', onScroll);
    return () => {
      win.cancelAnimationFrame(frame);
      target.removeEventListener('scroll', onScroll);
      win.removeEventListener('resize', onScroll);
    };
  }, [sections, targetOffset, bounds, activate, container, hold]);
  useEffect(() => () => clearTimeout(lock.current), []);

  const current = getActiveHref ? getActiveHref(active) : active;
  // A horizontal list keeps the marked link in view; scrollIntoView would also move the page.
  useEffect(() => {
    const strip = list.current;
    const link = vertical ? null : strip?.querySelector('[aria-current]');
    if (!strip || !link) return;
    const a = link.getBoundingClientRect();
    const b = strip.getBoundingClientRect();
    if (a.left < b.left) strip.scrollLeft += a.left - b.left;
    else if (a.right > b.right) strip.scrollLeft += a.right - b.right;
  }, [current, vertical]);

  const press = (event: MouseEvent<HTMLAnchorElement>, item: AnchorItem): void => {
    onItemClick?.(
      Object.freeze({
        item,
        href: item.href,
        source: pressSource(event),
        get defaultPrevented() {
          return event.defaultPrevented;
        },
        preventDefault: () => event.preventDefault(),
      }),
    );
    // A modified press (a new tab) and another target are the browser's.
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || (item.target && item.target !== '_self')) return;
    const doc = event.currentTarget.ownerDocument;
    const win = doc.defaultView;
    const section = sectionOf(doc, item.href);
    if (!win || !section) return;
    event.preventDefault();
    const url = new URL(item.href, doc.location.href);
    const mode = item.history ?? history;
    if (mode !== 'none' && url.hash !== doc.location.hash) {
      if (mode === 'replace') win.history.replaceState(win.history.state, '', url);
      else win.history.pushState(null, '', url);
    }
    const scroller = container();
    hold();
    activate(item.href);
    (scroller ?? win).scrollBy({
      top: section.getBoundingClientRect().top - edgeOf(scroller) - (item.targetOffset ?? targetOffset),
      behavior: win.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
    focusSection(section);
  };

  const render = (entries: readonly AnchorItem[], depth: number): ReactElement[] =>
    entries.map((item) => (
      <li key={item.key ?? item.href} className="salmon-anchor-item">
        <a
          href={item.href}
          target={item.target}
          rel={item.target === '_blank' ? 'noopener' : undefined}
          className={cx('salmon-anchor-link', item.className)}
          style={depth ? ({ '--salmon-anchor-depth': depth } as CSSProperties) : undefined}
          aria-current={item.href === current ? 'location' : undefined}
          onClick={(event) => press(event, item)}
        >
          {item.label}
        </a>
        {vertical && item.items?.length ? <ul className="salmon-anchor-list">{render(item.items, depth + 1)}</ul> : null}
      </li>
    ));

  return (
    <nav
      {...rest}
      ref={ref}
      className={cx('salmon-anchor', className)}
      style={sticky && offsetTop ? { top: offsetTop, ...style } : style}
      data-orientation={orientation}
      data-sticky={sticky ? '' : undefined}
      data-indicator={indicator ? '' : undefined}
    >
      <ul ref={list} className="salmon-anchor-list">
        {render(items, 0)}
      </ul>
    </nav>
  );
}

/** One link of an `Anchor`, also `Anchor.Link`. Renders nothing itself: the Anchor reads its props. */
export function AnchorLink(_props: AnchorLinkProps): null {
  return null;
}

// eslint-disable-next-line @typescript-eslint/no-namespace
export declare namespace Anchor {
  export const Link: typeof AnchorLink;
}
Object.assign(Anchor, { Link: AnchorLink });
