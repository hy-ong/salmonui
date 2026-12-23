'use client';

// Masonry. The server render is a CSS grid with `columns` equal columns (the
// column count follows the breakpoint through media queries), so the first
// paint needs no JavaScript. After hydration the items are measured, placed
// in the shortest column and positioned absolutely. The measured values go
// straight to the DOM as custom properties and a `data-ready` attribute,
// which React does not own, so a re-layout renders nothing. Items with a
// known height are placed in the server render: they share one grid row, each
// moved down by its block-start margin.

import { Children, cloneElement, isValidElement, useLayoutEffect, useRef, type CSSProperties, type HTMLAttributes, type ReactElement, type ReactNode, type Ref } from 'react';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { BREAKPOINTS, type Breakpoint } from '../internal/breakpoints.js';
import { spacing, type SpacingValue } from '../internal/spacing.js';
import { arrangeMasonry } from './layout.js';

/** A gap: spacing steps of 0.25rem (`4` is 1rem), or a CSS length; one value, or one per viewport breakpoint. */
export type MasonryGap = SpacingValue | Partial<Record<Breakpoint, SpacingValue>>;

export type MasonryPart = 'item';

/** Column counts by viewport breakpoint, mobile first: sm 640px, md 768px, lg 1024px, xl 1280px, 2xl 1536px. */
export type MasonryColumns = Partial<Record<Breakpoint, number>>;

export interface MasonryItemData<T = unknown> {
  readonly key: string | number;
  /** Keeps the item in this column (from 0); past the last column it takes the last one. */
  readonly column?: number | undefined;
  /**
   * Height in px, when it is known: the item takes it and is not measured.
   * With a height on every item the server render is placed already.
   */
  readonly height?: number | undefined;
  /** Content of the item; wins over `renderItem`. */
  readonly children?: ReactNode;
  readonly data?: T | undefined;
}

/** One entry of `onLayoutChange`, in item order. */
export interface MasonryLayoutEntry {
  readonly key: string | number;
  readonly column: number;
}

export interface MasonryItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Keeps the item in this column (from 0); past the last column it takes the last one. */
  readonly column?: number | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** A Masonry cell (`.salmon-masonry-item`), for a column or div attributes on one child. */
export function MasonryItem(props: MasonryItemProps): ReactElement {
  const { column: _column, className, ...rest } = props;
  return <div {...rest} className={className ? `salmon-masonry-item ${className}` : 'salmon-masonry-item'} />;
}

export interface MasonryProps<T = unknown> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Each child is one item; `Masonry.Item` sets its column or attributes. */
  readonly children?: ReactNode;
  /** A number, or counts by breakpoint (`base` defaults to 1). Default `3`. */
  readonly columns?: number | MasonryColumns | undefined;
  /** Space between items: spacing steps of 0.25rem, or a CSS length; or one per breakpoint. Default `4` (1rem). */
  readonly gap?: MasonryGap | undefined;
  /** Space between columns; wins over `gap`. */
  readonly columnGap?: MasonryGap | undefined;
  /** Space between the items of a column; wins over `gap`. */
  readonly rowGap?: MasonryGap | undefined;
  /** Data form of the items; wins over `children`. */
  readonly items?: readonly MasonryItemData<T>[] | undefined;
  /** Content of an item of `items` that has no `children`. */
  readonly renderItem?: ((item: MasonryItemData<T>, state: { readonly index: number }) => ReactNode) | undefined;
  /** The columns the items were placed in, when that assignment changes. */
  readonly onLayoutChange?: ((layout: readonly MasonryLayoutEntry[]) => void) | undefined;
  /** Extra class per part. */
  readonly classNames?: Partial<Record<MasonryPart, string>> | undefined;
  /** Inline style per part. */
  readonly styles?: Partial<Record<MasonryPart, CSSProperties>> | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

interface Entry {
  readonly key: string | number;
  readonly column: number | undefined;
  readonly height: number | undefined;
  readonly node: ReactElement;
}

const DEFAULT_COLUMNS = 3;
const WIDER = BREAKPOINTS.map(([name]) => name);

/** px of a computed gap: `16px`, a percentage of `width`, or `normal` (0). */
const gapPx = (value: string, width: number): number => (value.endsWith('%') ? (Number.parseFloat(value) / 100) * width : Number.parseFloat(value) || 0);
/** The items of the masonry, without the ones fading out. */
const cellsOf = (el: Element): HTMLElement[] => (Array.from(el.children) as HTMLElement[]).filter((cell) => !cell.hasAttribute('data-leaving'));
const num = (value: string): number => Number.parseFloat(value) || 0;

/** The server placement of an item that asks for a column, when the column count is one number. */
const gridColumn = (column: number | undefined, columns: number | MasonryColumns): CSSProperties | undefined =>
  column === undefined || typeof columns !== 'number' ? undefined : { gridColumn: Math.min(column, columns - 1) + 1 };

type Steps<T> = T | Partial<Record<Breakpoint, T>> | undefined;
const step = <T,>(value: Steps<T>, name: Breakpoint): T | undefined => (typeof value === 'object' ? (value as Partial<Record<Breakpoint, T>>)[name] : (value as T | undefined));

/** The value in effect at every breakpoint from `base`: `value`, else `fallback`, each filled from the next smaller one. */
function perBreakpoint<T extends string | number>(value: Steps<T>, fallback?: Steps<T>): (T | undefined)[] {
  let own: T | undefined;
  let other: T | undefined;
  return (['base', ...WIDER] as const).map((name) => {
    own = step(value, name) ?? own;
    other = step(fallback, name) ?? other;
    return own ?? other;
  });
}

type Vars = Record<string, string | number>;

/** Writes `values` as `--salmon-masonry-own-<name>` and `-sm` to `-2xl`; the stylesheet reads one per breakpoint. */
function assign(vars: Vars, name: string, values: readonly (string | number | undefined)[]): void {
  values.forEach((value, index) => {
    if (value !== undefined) vars[`--salmon-masonry-own-${name}${index ? `-${WIDER[index - 1]}` : ''}`] = value;
  });
}

/** px of a gap where nothing is laid out yet; it only decides which column is the shortest. */
const estimate = (gap: SpacingValue | undefined): number => (gap === undefined ? 16 : typeof gap === 'number' ? gap * 4 : num(gap) * (gap.endsWith('rem') ? 16 : 1));

/**
 * The placement of items whose heights are all known, as own variables of
 * each item: its grid column and the distance from the top, per breakpoint.
 */
function placeKnown(items: readonly MasonryItemData[], columns: number | MasonryColumns, rowGap: MasonryGap | undefined, gap: MasonryGap | undefined): Vars[] | null {
  if (items.length === 0 || items.some((item) => item.height === undefined)) return null;
  const responsive = typeof columns === 'object';
  const gaps = perBreakpoint(rowGap, gap);
  const out: Vars[] = items.map(() => ({}));
  const heights = items.map((item) => item.height as number);
  const wanted = items.map((item) => item.column);
  perBreakpoint(columns, 1).forEach((count, index) => {
    if (index && !responsive) return;
    const pixels = estimate(gaps[index]);
    const suffix = index ? `-${WIDER[index - 1]}` : '';
    const above = new Array<number>(count as number).fill(0);
    arrangeMasonry(heights, wanted, count as number, pixels).placements.forEach(({ column, top }, at) => {
      const before = above[column] ?? 0;
      above[column] = before + 1;
      out[at]![`--salmon-masonry-own-column${suffix}`] = column + 1;
      out[at]![`--salmon-masonry-own-top${suffix}`] = `calc(${top - before * pixels}px + ${before} * var(--salmon-masonry-gap-now))`;
    });
  });
  return out;
}

/** Fades a removed item out where it was. React has let go of the element, so it is ours until it is gone. */
function leave(root: HTMLElement, item: Element): void {
  item.setAttribute('data-leaving', '');
  item.setAttribute('aria-hidden', 'true');
  item.setAttribute('inert', '');
  root.append(item);
  // The stylesheet has no animation with reduced motion.
  const fade = item.getAnimations().filter((animation) => animation instanceof CSSAnimation);
  void Promise.allSettled(fade.map((animation) => animation.finished)).then(() => item.remove());
}

/** Masonry (`.salmon-masonry`, `data-ready` once the items are placed). */
export function Masonry<T = unknown>(props: MasonryProps<T>): ReactElement {
  const { children, columns, gap, columnGap, rowGap, items, renderItem, onLayoutChange, classNames, styles, className, style, ref, ...rest } = props;
  const known = items ? placeKnown(items, columns ?? DEFAULT_COLUMNS, rowGap, gap) : null;

  const entries: Entry[] = items
    ? items.map((item, index) => ({
        key: item.key,
        column: item.column,
        height: item.height,
        node: (
          <MasonryItem
            key={item.key}
            className={classNames?.item}
            style={{ ...(known ? known[index] : gridColumn(item.column, columns ?? DEFAULT_COLUMNS)), ...(item.height === undefined ? null : { blockSize: item.height }), ...styles?.item } as CSSProperties}
          >
            {item.children ?? renderItem?.(item, { index })}
          </MasonryItem>
        ),
      }))
    : Children.toArray(children).map((child, index) => {
        const element = isValidElement(child) ? child : undefined;
        // `toArray` turns a child's own key `a` into `.$a` (`.1:$a` in a nested array) and gives the others `.0`.
        const key = /^\.(?:[^$]*:)?\$(.*)$/s.exec(element?.key ?? '')?.[1] ?? index;
        if (element?.type !== MasonryItem) {
          return {
            key,
            column: undefined,
            height: undefined,
            node: (
              <MasonryItem key={element?.key ?? index} className={classNames?.item} style={styles?.item}>
                {child}
              </MasonryItem>
            ),
          };
        }
        const item = element as ReactElement<MasonryItemProps>;
        const { column, className: own } = item.props;
        const placed = gridColumn(column, columns ?? DEFAULT_COLUMNS);
        const added = placed || classNames?.item || styles?.item;
        return {
          key,
          column,
          height: undefined,
          node: added ? cloneElement(item, { className: [classNames?.item, own].filter(Boolean).join(' ') || undefined, style: { ...placed, ...styles?.item, ...item.props.style } }) : item,
        };
      });

  // Own variables: set on this masonry only, so a nested one keeps its defaults.
  const vars: Vars = {};
  if (typeof columns === 'number') vars['--salmon-masonry-own-base'] = columns;
  else if (columns) {
    vars['--salmon-masonry-own-base'] = columns.base ?? 1;
    for (const name of WIDER) {
      const count = columns[name];
      if (count !== undefined) vars[`--salmon-masonry-own-${name}`] = count;
    }
  }
  if (gap !== undefined && typeof gap !== 'object') vars['--salmon-masonry-own-gap'] = spacing(gap);
  for (const [name, value] of [['column-gap', columnGap], ['row-gap', rowGap]] as const) {
    const varies = typeof value === 'object' || typeof gap === 'object';
    if (varies) assign(vars, name, perBreakpoint(value, gap).map((size) => (size === undefined ? undefined : spacing(size))));
    else if (value !== undefined) vars[`--salmon-masonry-own-${name}`] = spacing(value);
  }
  const computed = Object.keys(vars).length === 0 ? style : ({ ...vars, ...style } as CSSProperties);

  const root = useRef<HTMLDivElement | null>(null);
  const setRef = useMergedRef(ref, root);
  const assigned = useRef('[]');
  const observer = useRef<{ readonly resize: ResizeObserver; readonly observed: Set<Element> } | null>(null);

  const report = (layout: MasonryLayoutEntry[]): void => {
    const signature = JSON.stringify(layout);
    if (signature === assigned.current) return;
    assigned.current = signature;
    onLayoutChange?.(layout);
  };

  const arrange = (): void => {
    const el = root.current;
    if (!el) return;
    const cells = cellsOf(el);
    if (cells.length === 0) {
      el.removeAttribute('data-ready');
      report([]);
      return;
    }
    // Hidden (an inactive tab): keep what is there; the observer calls again once it has a size.
    if (el.clientWidth === 0) return;
    const computedStyle = getComputedStyle(el);
    const count = Number.parseInt(computedStyle.getPropertyValue('--salmon-masonry-count'), 10);
    if (!(count >= 1)) return; // no stylesheet
    // Percentages of an absolute item count from the padding box, so the padding is taken off by hand.
    const start = num(computedStyle.paddingInlineStart);
    const padding = start + num(computedStyle.paddingInlineEnd);
    const content = el.clientWidth - padding;
    const inline = gapPx(computedStyle.columnGap, content);
    const column = `(100% - ${padding + (count - 1) * inline}px) / ${count}`;
    for (const cell of cells) cell.style.setProperty('--salmon-masonry-item-width', `calc(${column})`);
    el.setAttribute('data-ready', '');
    // Read every unknown height before writing a position: one reflow. offsetHeight ignores transforms.
    const heights = cells.map((cell, index) => entries[index]?.height ?? cell.offsetHeight);
    const { placements, height } = arrangeMasonry(
      heights,
      entries.map((entry) => entry.column),
      count,
      gapPx(computedStyle.rowGap, content),
    );
    const top = num(computedStyle.paddingBlockStart);
    placements.forEach((placement, index) => {
      const cell = cells[index];
      cell?.style.setProperty('--salmon-masonry-item-x', `calc(${start}px + ${placement.column} * (${column} + ${inline}px))`);
      cell?.style.setProperty('--salmon-masonry-item-y', `${top + placement.top}px`);
    });
    const frame = top + num(computedStyle.paddingBlockEnd) + num(computedStyle.borderTopWidth) + num(computedStyle.borderBottomWidth);
    el.style.setProperty('--salmon-masonry-block-size', `${height + frame}px`);
    report(placements.map((placement, index) => ({ key: entries[index]?.key ?? index, column: placement.column })));
  };

  const latest = useRef(arrange);

  // Size changes of the masonry and its items (an image loads, content grows) and of the viewport
  // (a breakpoint can change the count without resizing the masonry), at most once per frame.
  useLayoutEffect(() => {
    if (typeof ResizeObserver === 'undefined') return undefined;
    let frame = 0;
    const schedule = (): void => {
      frame ||= requestAnimationFrame(() => {
        frame = 0;
        latest.current();
      });
    };
    const resize = new ResizeObserver(schedule);
    observer.current = { resize, observed: new Set() };
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.current = null;
    };
  }, []);

  // After every render: items may have been added, removed or reordered.
  useLayoutEffect(() => {
    latest.current = arrange;
    const el = root.current;
    const watch = observer.current;
    if (el && watch) {
      const targets = new Set<Element>([el, ...cellsOf(el)]);
      for (const target of watch.observed) {
        if (targets.has(target)) continue;
        watch.resize.unobserve(target);
        watch.observed.delete(target);
        if (el.hasAttribute('data-ready')) leave(el, target);
      }
      for (const target of targets) {
        if (watch.observed.has(target)) continue;
        watch.resize.observe(target);
        watch.observed.add(target);
      }
    }
    arrange();
  });

  return (
    <div {...rest} ref={setRef} className={className ? `salmon-masonry ${className}` : 'salmon-masonry'} style={computed} data-placed={known ? '' : undefined}>
      {entries.map((entry) => entry.node)}
    </div>
  );
}

Masonry.Item = MasonryItem;
