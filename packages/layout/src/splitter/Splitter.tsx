'use client';

// Splitter (APG Window Splitter). Panes are CSS flex
// items with `flex-basis`, so the server render already has the final
// layout (no measurement, no layout shift on hydration). A separator drag
// writes `flex-basis` once per frame through internal/pointer-drag.ts and
// calls `onResize`; React state changes once, on release (`onSizesChange`).

import { Children, isValidElement, useId, useLayoutEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type MouseEvent, type PointerEvent as ReactPointerEvent, type ReactElement, type ReactNode, type Ref, type TransitionEvent } from 'react';
import { useDisabled } from '@salmonui/core/internal/config';
import { startPointerDrag } from '@salmonui/core/internal/pointer-drag';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';

/** A pane size: px as a number (or `'240px'`), or a percentage of the splitter (`'30%'`). */
export type SplitterSize = number | `${number}px` | `${number}%`;

/** Second argument of `onCollapsedChange`; `preventDefault()` keeps an uncontrolled pane as it is. */
export interface SplitterCollapseEvent {
  readonly source: 'keyboard' | 'pointer' | 'api';
  readonly defaultPrevented: boolean;
  preventDefault(): void;
}

/** Which separators of a pane carry its collapse button. */
export interface SplitterCollapsible {
  /** A button on the separator before the pane (inline start). Default false. */
  readonly start?: boolean | undefined;
  /** A button on the separator after the pane. Default false. */
  readonly end?: boolean | undefined;
  /** `'auto'` (default): on hover, button focus or a device without hover; `true`: always; `false`: no button. */
  readonly showButton?: boolean | 'auto' | undefined;
}

export interface SplitterPaneProps extends Omit<HTMLAttributes<HTMLDivElement>, 'id' | 'content'> {
  /** Stable pane id: the key of `sizes`, the target of `aria-controls`. */
  readonly id: string;
  readonly children?: ReactNode;
  /** Size when `sizes` has no entry for this pane. */
  readonly defaultSize?: SplitterSize | undefined;
  readonly minSize?: SplitterSize | undefined;
  readonly maxSize?: SplitterSize | undefined;
  /** Default true; a separator between two non-resizable panes is not focusable. */
  readonly resizable?: boolean | undefined;
  /** `true` is `{ start: true, end: true, showButton: 'auto' }`. Default false. */
  readonly collapsible?: boolean | SplitterCollapsible | undefined;
  readonly collapsed?: boolean | undefined;
  readonly defaultCollapsed?: boolean | undefined;
  readonly onCollapsedChange?: ((collapsed: boolean, event: SplitterCollapseEvent) => void) | undefined;
  /** After a collapse or expand was applied. */
  readonly onAfterCollapsedChange?: ((collapsed: boolean) => void) | undefined;
  /** Size while collapsed (a rail). Default 0. */
  readonly collapsedSize?: SplitterSize | undefined;
  /** Do not render the content while collapsed. Default: the `Splitter`'s value (false). */
  readonly unmountCollapsed?: boolean | undefined;
}

/** `Splitter.Pane`: a descriptor read by its `Splitter` (it renders through the splitter). */
export function SplitterPane(_props: SplitterPaneProps): ReactElement | null {
  return null;
}

export interface SplitterLocaleText {
  /** Separator label. Default `"Resize"`. */
  readonly resizePane?: string | undefined;
  /** Collapse button label. Default `"Collapse"`. */
  readonly collapsePane?: string | undefined;
  /** Expand button label. Default `"Expand"`. */
  readonly expandPane?: string | undefined;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly splitter?: SplitterLocaleText | undefined;
  }
}

export interface SplitterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onResize'> {
  /** `Splitter.Pane` children. */
  readonly children?: ReactNode;
  /** Data form of the panes (props of `Splitter.Pane` plus `content`); wins over `children`. */
  readonly panes?: readonly (SplitterPaneProps & { readonly content?: ReactNode })[] | undefined;
  /** Default `'horizontal'` (panes side by side). */
  readonly orientation?: 'horizontal' | 'vertical' | undefined;
  /** Controlled sizes by pane id (panes without a size share the rest). */
  readonly sizes?: Readonly<Record<string, SplitterSize>> | undefined;
  readonly defaultSizes?: Readonly<Record<string, SplitterSize>> | undefined;
  /** Once at the end of a resize (pointer release or a key press), sizes in each pane's unit. */
  readonly onSizesChange?: ((sizes: Record<string, SplitterSize>) => void) | undefined;
  readonly onResizeStart?: ((paneIds: readonly [string, string]) => void) | undefined;
  /** Once per animation frame during a drag, px sizes of the two panes; not for React state. */
  readonly onResize?: ((sizes: Readonly<Record<string, number>>) => void) | undefined;
  /** Separators are inert. */
  readonly disabled?: boolean | undefined;
  /** Icons of the collapse buttons: `start` points to the previous side, `end` to the next one. */
  readonly collapseIcon?: { readonly start?: ReactNode; readonly end?: ReactNode } | undefined;
  /** Drag only a preview of the separator and resize the panes on release. Default false. */
  readonly lazy?: boolean | undefined;
  /** A grip centered on every separator. Default: none, the separator is a line. */
  readonly handleIcon?: ReactNode;
  /** A double click on a separator that can resize. */
  readonly onSeparatorDoubleClick?: ((paneIds: readonly [string, string], event: MouseEvent<HTMLDivElement>) => void) | undefined;
  /** A double click puts both panes back to `defaultSizes` / `defaultSize`. Default false. */
  readonly resetOnDoubleClick?: boolean | undefined;
  /** Do not render the content of collapsed panes. Default false. */
  readonly unmountCollapsed?: boolean | undefined;
  /** Transition pane sizes on collapse and expand. Default false. */
  readonly animated?: boolean | undefined;
  readonly localeText?: SplitterLocaleText | undefined;
  /** The splitter element. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

interface Pane extends SplitterPaneProps {
  readonly content?: ReactNode;
}

const px = (v: SplitterSize | undefined): string | undefined => (typeof v === 'number' ? `${v}px` : v);
const cx = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

/** px of a size inside a container of `total` px. */
function toPx(v: SplitterSize | undefined, total: number, fallback: number): number {
  if (v === undefined) return fallback;
  if (typeof v === 'number') return v;
  const n = Number.parseFloat(v);
  return v.endsWith('%') ? (n / 100) * total : n;
}

/** A px value in the unit of `like` (percent sizes stay percent). */
function inUnit(value: number, like: SplitterSize | undefined, total: number): SplitterSize {
  return typeof like === 'string' && like.endsWith('%') && total > 0 ? `${Math.round((value / total) * 10000) / 100}%` : Math.round(value);
}

const event = (source: SplitterCollapseEvent['source']) => {
  let prevented = false;
  const e: SplitterCollapseEvent = {
    source,
    get defaultPrevented() {
      return prevented;
    },
    preventDefault() {
      prevented = true;
    },
  };
  return e;
};

type Side = 'start' | 'end';

/** The collapse settings of a pane, or undefined when it cannot collapse. */
function collapsing(p: SplitterPaneProps): SplitterCollapsible | undefined {
  const c = p.collapsible === true ? { start: true, end: true } : p.collapsible;
  return c && (c.start || c.end) ? c : undefined;
}

// Chevrons pointing [start, end] in a horizontal LTR (mirrored in CSS for RTL) and a vertical splitter.
const CHEVRONS = { horizontal: ['M10 4 6 8l4 4', 'm6 4 4 4-4 4'], vertical: ['m4 10 4-4 4 4', 'm4 6 4 4 4-4'] } as const;

/** Splitter (`.salmon-splitter`, `data-orientation`). */
export function Splitter(props: SplitterProps): ReactElement {
  const { children, panes: panesProp, orientation = 'horizontal', sizes: sizesProp, defaultSizes, onSizesChange, onResizeStart, onResize, disabled: ownDisabled, collapseIcon, unmountCollapsed, animated, lazy, handleIcon, onSeparatorDoubleClick, resetOnDoubleClick, localeText: ownText, className, ref, ...rest } = props;
  const disabled = useDisabled(ownDisabled);
  const localeText = useLocaleText('splitter', ownText);
  const panes: Pane[] = panesProp
    ? [...panesProp]
    : Children.toArray(children)
        .filter((c): c is ReactElement<SplitterPaneProps> => isValidElement(c) && c.type === SplitterPane)
        .map((c) => c.props);
  const [innerSizes, setInnerSizes] = useState<Record<string, SplitterSize>>(() => {
    const init: Record<string, SplitterSize> = { ...defaultSizes };
    for (const p of panes) if (init[p.id] === undefined && p.defaultSize !== undefined) init[p.id] = p.defaultSize;
    return init;
  });
  const sizes = sizesProp ?? innerSizes;
  const [innerCollapsed, setInnerCollapsed] = useState<Record<string, boolean>>(() => Object.fromEntries(panes.map((p) => [p.id, p.defaultCollapsed === true])));
  const isCollapsed = (p: Pane): boolean => p.collapsed ?? innerCollapsed[p.id] === true;
  const base = useId();
  const domId = (p: Pane): string => `${base}-${p.id}`;
  const root = useRef<HTMLDivElement | null>(null);
  const setRef = useMergedRef(ref, root);
  const horizontal = orientation === 'horizontal';
  // Lengths along the splitter axis: a pane's outer size, the container's inner size.
  const outer = (el: HTMLElement): number => (horizontal ? el.offsetWidth : el.offsetHeight);
  const inner = (el: HTMLElement): number => (horizontal ? el.clientWidth : el.clientHeight);
  const snapshot = { panes, sizes, onSizesChange, onResize, onResizeStart, sizesProp };
  const latest = useRef(snapshot);
  useLayoutEffect(() => {
    latest.current = snapshot;
  });

  const toggle = (p: Pane, source: SplitterCollapseEvent['source']): void => {
    if (!collapsing(p)) return;
    const next = !isCollapsed(p);
    const e = event(source);
    p.onCollapsedChange?.(next, e);
    if (e.defaultPrevented) return;
    if (p.collapsed === undefined) setInnerCollapsed((m) => ({ ...m, [p.id]: next }));
    p.onAfterCollapsedChange?.(next);
  };

  // The transition is switched on for a collapse or expand only, so that resizing never animates.
  // This runs before `syncAria`, whose layout read would otherwise apply the new sizes first.
  const collapsedKey = panes.map((p) => (isCollapsed(p) ? '1' : '0')).join('');
  const shownKey = useRef(collapsedKey);
  useLayoutEffect(() => {
    if (shownKey.current === collapsedKey) return;
    shownKey.current = collapsedKey;
    if (animated) root.current?.setAttribute('data-animating', '');
  }, [animated, collapsedKey]);

  // aria-valuenow / -min / -max: the primary pane's share of the splitter in percent, written after
  // every render and resize (layout reads happen here, never during render).
  const syncAria = (): void => {
    const el = root.current;
    if (!el) return;
    const total = inner(el);
    const pct = (v: number): string => String(Math.round((v / total) * 100));
    for (const sep of el.querySelectorAll<HTMLElement>(':scope > .salmon-splitter-separator')) {
      const a = sep.previousElementSibling as HTMLElement | null;
      if (!a || total <= 0) continue;
      const pane = latest.current.panes.find((p) => domId(p) === a.id);
      sep.setAttribute('aria-valuenow', pct(outer(a)));
      sep.setAttribute('aria-valuemin', pct(toPx(pane?.minSize, total, 0)));
      sep.setAttribute('aria-valuemax', pct(toPx(pane?.maxSize, total, total)));
    }
  };
  useLayoutEffect(syncAria);

  /** Measures the two panes around separator `i` and returns a resize function (px delta along the logical axis). */
  const begin = (i: number) => {
    const el = root.current as HTMLDivElement;
    // Ends a running collapse transition, so the panes measure at their final size.
    el.removeAttribute('data-animating');
    const { panes: ps, sizes: ss } = latest.current;
    const a = ps[i] as Pane;
    const b = ps[i + 1] as Pane;
    const find = (p: Pane): HTMLElement => el.querySelector<HTMLElement>(`[id="${domId(p)}"]`) as HTMLElement;
    const ea = find(a);
    const eb = find(b);
    const total = inner(el);
    const a0 = outer(ea);
    const b0 = outer(eb);
    const lo = Math.max(toPx(a.minSize, total, 0), a0 + b0 - toPx(b.maxSize, total, Infinity));
    const hi = Math.min(toPx(a.maxSize, total, Infinity), a0 + b0 - toPx(b.minSize, total, 0));
    // A pane without an explicit size keeps filling (only the other one gets a basis), unless a third
    // pane fills too: that one would take part of the change, so both get a basis.
    const sa = ss[a.id] ?? a.defaultSize;
    const sb = ss[b.id] ?? b.defaultSize;
    const shared = ps.some((p) => p !== a && p !== b && !isCollapsed(p) && (ss[p.id] ?? p.defaultSize) === undefined);
    const setA = shared || sa !== undefined || sb === undefined;
    const setB = shared || sb !== undefined;
    // The inline flex React rendered. It is put back before React takes over again: React skips a style
    // whose value did not change, so a leftover drag size would stay.
    const fa = ea.style.flex;
    const fb = eb.style.flex;
    const restore = (): void => {
      ea.style.flex = fa;
      eb.style.flex = fb;
    };
    let last = { [a.id]: a0, [b.id]: b0 };
    /** The size of the first pane after moving `delta` px, within both panes' limits. */
    const clamp = (delta: number): number => Math.min(Math.max(a0 + delta, lo), Math.max(lo, hi));
    const apply = (delta: number): Record<string, number> => {
      const na = clamp(delta);
      const nb = a0 + b0 - na;
      if (setA) ea.style.flex = `0 0 ${na}px`;
      if (setB) eb.style.flex = `0 0 ${nb}px`;
      last = { [a.id]: na, [b.id]: nb };
      return last;
    };
    const commit = (): void => {
      const l = latest.current;
      const next: Record<string, SplitterSize> = { ...l.sizes };
      if (setA) next[a.id] = inUnit(last[a.id] as number, sa, total);
      if (setB) next[b.id] = inUnit(last[b.id] as number, sb, total);
      if (l.sizesProp === undefined) setInnerSizes(next);
      l.onSizesChange?.(next);
      // After the callback, so it can still measure the resized panes; React renders the new sizes next.
      restore();
    };
    return { clamp, apply, commit, a0, lo, hi, cancel: restore, ids: [a.id, b.id] as const };
  };
  const logical = (dx: number, dy: number): number => {
    if (!horizontal) return dy;
    const el = root.current;
    return el && el.ownerDocument.defaultView?.getComputedStyle(el).direction === 'rtl' ? -dx : dx;
  };

  // Both handlers are attached to active separators only (never while `disabled`).
  const onPointerDown = (i: number) => (e: ReactPointerEvent<HTMLDivElement>) => {
    // A collapsed pane has a fixed size until it is expanded.
    if (isCollapsed(panes[i] as Pane) || isCollapsed(panes[i + 1] as Pane)) return;
    const sep = e.currentTarget;
    const r = begin(i);
    const started = startPointerDrag(e.nativeEvent, sep, {
      onMove: (d) => {
        const delta = logical(d.dx, d.dy);
        if (!lazy) {
          // Not inside the optional call: without `onResize` its arguments are not evaluated.
          const next = r.apply(delta);
          latest.current.onResize?.(next);
          return;
        }
        // Only the separator moves; `logical` turns the offset back into a physical one under RTL.
        const offset = r.clamp(delta) - r.a0;
        sep.style.transform = horizontal ? `translateX(${logical(offset, 0)}px)` : `translateY(${offset}px)`;
      },
      onEnd: (d, cancelled) => {
        sep.removeAttribute('data-dragging');
        if (lazy) sep.style.transform = '';
        if (cancelled || !(d.dx || d.dy)) {
          r.cancel();
          return;
        }
        if (lazy) r.apply(logical(d.dx, d.dy));
        r.commit();
      },
    });
    if (started) {
      e.preventDefault();
      sep.dataset['dragging'] = '';
      latest.current.onResizeStart?.(r.ids);
    }
  };

  const onKeyDown = (i: number) => (e: KeyboardEvent<HTMLDivElement>) => {
    const a = panes[i] as Pane;
    const b = panes[i + 1] as Pane;
    if (e.key === 'Enter') {
      e.preventDefault();
      // A collapsed pane is expanded first; the pane before the separator is the one collapsed.
      const expandsNext = !isCollapsed(a) && isCollapsed(b) && collapsing(b) !== undefined;
      toggle(collapsing(a) && !expandsNext ? a : b, 'keyboard');
      return;
    }
    if (isCollapsed(a) || isCollapsed(b)) return;
    const step = e.shiftKey ? 50 : 10;
    const fwd = horizontal ? 'ArrowRight' : 'ArrowDown';
    const back = horizontal ? 'ArrowLeft' : 'ArrowUp';
    let delta: number | null = null;
    const r = begin(i);
    if (e.key === fwd) delta = step;
    else if (e.key === back) delta = -step;
    else if (e.key === 'Home') delta = r.lo - r.a0;
    else if (e.key === 'End') delta = r.hi - r.a0;
    if (delta === null) return;
    e.preventDefault();
    // Arrow keys follow the reading direction in a horizontal RTL splitter.
    if (horizontal && (e.key === fwd || e.key === back)) delta = logical(delta, 0);
    r.apply(delta);
    r.commit();
  };

  const onDoubleClick = (i: number) => (e: MouseEvent<HTMLDivElement>) => {
    const pair = [panes[i] as Pane, panes[i + 1] as Pane] as const;
    onSeparatorDoubleClick?.([pair[0].id, pair[1].id], e);
    if (!resetOnDoubleClick || e.defaultPrevented) return;
    root.current?.removeAttribute('data-animating');
    const next: Record<string, SplitterSize> = { ...sizes };
    for (const p of pair) {
      const size = defaultSizes?.[p.id] ?? p.defaultSize;
      if (size === undefined) delete next[p.id];
      else next[p.id] = size;
    }
    if (sizesProp === undefined) setInnerSizes(next);
    onSizesChange?.(next);
  };

  const label = localeText?.resizePane ?? 'Resize';
  const collapseLabel = localeText?.collapsePane ?? 'Collapse';
  const expandLabel = localeText?.expandPane ?? 'Expand';
  /** The button of `p` on a neighboring separator; `toward` is the side of that separator `p` is on. */
  const collapseButton = (p: Pane, toward: Side, neighbor: Pane, separatorFocusable: boolean): ReactElement | null => {
    const c = collapsing(p);
    // `end` is the separator after the pane, so the pane is on that separator's start side.
    if (disabled || !c || !c[toward === 'start' ? 'end' : 'start'] || c.showButton === false) return null;
    const collapsed = isCollapsed(p);
    // Next to a collapsed pane only its expand button is offered.
    if (!collapsed && isCollapsed(neighbor)) return null;
    // Where the chevron points, which is also the side of the line the button sits on, so the expand
    // button of a collapsed edge pane stays inside the splitter.
    const side: Side = collapsed === (toward === 'start') ? 'end' : 'start';
    return (
      <button
        key={p.id}
        type="button"
        className="salmon-splitter-collapse"
        data-side={side}
        data-pane-id={p.id}
        data-always={c.showButton === true ? '' : undefined}
        aria-label={collapsed ? expandLabel : collapseLabel}
        aria-controls={domId(p)}
        aria-expanded={!collapsed}
        // Enter on the separator does the same, except for the second of two collapsible panes.
        tabIndex={separatorFocusable && (toward === 'start' || collapsed || !collapsing(neighbor)) ? -1 : undefined}
        onClick={() => toggle(p, 'pointer')}
      >
        {collapseIcon?.[side] ?? (
          <svg className="salmon-splitter-chevron" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d={CHEVRONS[orientation][side === 'start' ? 0 : 1]} />
          </svg>
        )}
      </button>
    );
  };
  const out: ReactNode[] = [];
  panes.forEach((p, i) => {
    const collapsed = isCollapsed(p);
    const size = collapsed ? (p.collapsedSize ?? 0) : (sizes[p.id] ?? p.defaultSize);
    const { id: _id, children: paneChildren, content, defaultSize: _ds, minSize, maxSize, resizable: _r, collapsible: _c, collapsed: _cd, defaultCollapsed: _dc, onCollapsedChange: _oc, onAfterCollapsedChange: _oa, collapsedSize: _cs, unmountCollapsed: unmount, className: paneClass, style: paneStyle, ...paneRest } = p;
    const style: CSSProperties = {
      flexBasis: px(size) ?? 0,
      flexGrow: size === undefined ? 1 : 0,
      flexShrink: size === undefined ? 1 : 0,
      [horizontal ? 'minWidth' : 'minHeight']: collapsed ? undefined : px(minSize),
      [horizontal ? 'maxWidth' : 'maxHeight']: collapsed ? undefined : px(maxSize),
      ...paneStyle,
    };
    if (i > 0) {
      const prev = panes[i - 1] as Pane;
      const active = !disabled && prev.resizable !== false && p.resizable !== false;
      out.push(
        <div
          key={`sep-${p.id}`}
          role="separator"
          className="salmon-splitter-separator"
          aria-orientation={horizontal ? 'vertical' : 'horizontal'}
          aria-controls={domId(prev)}
          aria-label={label}
          aria-disabled={active ? undefined : true}
          tabIndex={active ? 0 : undefined}
          data-disabled={active ? undefined : ''}
          onPointerDown={active ? onPointerDown(i - 1) : undefined}
          data-lazy={lazy ? '' : undefined}
          onKeyDown={active ? onKeyDown(i - 1) : undefined}
          onDoubleClick={active && (onSeparatorDoubleClick || resetOnDoubleClick) ? onDoubleClick(i - 1) : undefined}
        >
          {handleIcon === undefined || handleIcon === null ? null : (
            <span className="salmon-splitter-handle" aria-hidden="true">
              {handleIcon}
            </span>
          )}
        </div>,
      );
      const before = collapseButton(prev, 'start', p, active);
      const after = collapseButton(p, 'end', prev, active);
      if (before || after) {
        out.push(
          <div key={`controls-${p.id}`} className="salmon-splitter-controls">
            {before}
            {after}
          </div>,
        );
      }
    }
    out.push(
      <div key={p.id} {...paneRest} id={domId(p)} className={cx('salmon-splitter-pane', paneClass)} data-pane={p.id} data-collapsed={collapsed ? '' : undefined} style={style}>
        {collapsed && (unmount ?? unmountCollapsed) ? null : (content ?? paneChildren)}
      </div>,
    );
  });
  return (
    <div
      {...rest}
      ref={setRef}
      className={cx('salmon-splitter', className)}
      data-orientation={orientation}
      data-disabled={disabled ? '' : undefined}
      {...(animated
        ? {
            onTransitionEnd: (e: TransitionEvent<HTMLDivElement>) => {
              rest.onTransitionEnd?.(e);
              if (e.target instanceof Element && e.target.parentElement === e.currentTarget) {
                e.currentTarget.removeAttribute('data-animating');
                syncAria();
              }
            },
          }
        : null)}
    >
      {out}
    </div>
  );
}

Splitter.Pane = SplitterPane;
