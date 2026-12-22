'use client';

// Masonry. The server render is a CSS grid with `columns` equal columns (the
// column count follows the breakpoint through media queries), so the first
// paint needs no JavaScript. After hydration the items are measured, placed
// in the shortest column and positioned absolutely. The measured values go
// straight to the DOM as custom properties and a `data-ready` attribute,
// which React does not own, so a re-layout renders nothing.

import { Children, cloneElement, isValidElement, useLayoutEffect, useRef, type CSSProperties, type HTMLAttributes, type ReactElement, type ReactNode, type Ref } from 'react';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { spacing, type SpacingValue } from '../internal/spacing.js';
import { arrangeMasonry } from './layout.js';

/** A gap: spacing steps of 0.25rem (`4` is 1rem), or a CSS length. */
export type MasonryGap = SpacingValue;

/** Column counts by viewport breakpoint, mobile first: sm 640px, md 768px, lg 1024px, xl 1280px, 2xl 1536px. */
export type MasonryColumns = Partial<Record<'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl', number>>;

export interface MasonryItemData<T = unknown> {
  readonly key: string | number;
  /** Keeps the item in this column (from 0); past the last column it takes the last one. */
  readonly column?: number | undefined;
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
  /** Space between items: spacing steps of 0.25rem, or a CSS length. Default `4` (1rem). */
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
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

interface Entry {
  readonly key: string | number;
  readonly column: number | undefined;
  readonly node: ReactElement;
}

const DEFAULT_COLUMNS = 3;
const BREAKPOINTS = ['sm', 'md', 'lg', 'xl', '2xl'] as const;

/** px of a computed gap: `16px`, a percentage of `width`, or `normal` (0). */
const gapPx = (value: string, width: number): number => (value.endsWith('%') ? (Number.parseFloat(value) / 100) * width : Number.parseFloat(value) || 0);
const num = (value: string): number => Number.parseFloat(value) || 0;

/** The server placement of an item that asks for a column, when the column count is one number. */
const gridColumn = (column: number | undefined, columns: number | MasonryColumns): CSSProperties | undefined =>
  column === undefined || typeof columns !== 'number' ? undefined : { gridColumn: Math.min(column, columns - 1) + 1 };

/** Masonry (`.salmon-masonry`, `data-ready` once the items are placed). */
export function Masonry<T = unknown>(props: MasonryProps<T>): ReactElement {
  const { children, columns, gap, columnGap, rowGap, items, renderItem, onLayoutChange, className, style, ref, ...rest } = props;

  const entries: Entry[] = items
    ? items.map((item, index) => ({
        key: item.key,
        column: item.column,
        node: (
          <MasonryItem key={item.key} style={gridColumn(item.column, columns ?? DEFAULT_COLUMNS)}>
            {item.children ?? renderItem?.(item, { index })}
          </MasonryItem>
        ),
      }))
    : Children.toArray(children).map((child, index) => {
        const element = isValidElement(child) ? child : undefined;
        // `toArray` turns a child's own key `a` into `.$a` (`.1:$a` in a nested array) and gives the others `.0`.
        const key = /^\.(?:[^$]*:)?\$(.*)$/s.exec(element?.key ?? '')?.[1] ?? index;
        if (element?.type !== MasonryItem) return { key, column: undefined, node: <MasonryItem key={element?.key ?? index}>{child}</MasonryItem> };
        const item = element as ReactElement<MasonryItemProps>;
        const { column } = item.props;
        const placed = gridColumn(column, columns ?? DEFAULT_COLUMNS);
        return { key, column, node: placed ? cloneElement(item, { style: { ...placed, ...item.props.style } }) : item };
      });

  // Own variables: set on this masonry only, so a nested one keeps its defaults.
  const vars: Record<string, string | number> = {};
  if (typeof columns === 'number') vars['--salmon-masonry-own-base'] = columns;
  else if (columns) {
    vars['--salmon-masonry-own-base'] = columns.base ?? 1;
    for (const name of BREAKPOINTS) {
      const count = columns[name];
      if (count !== undefined) vars[`--salmon-masonry-own-${name}`] = count;
    }
  }
  if (gap !== undefined) vars['--salmon-masonry-own-gap'] = spacing(gap);
  if (columnGap !== undefined) vars['--salmon-masonry-own-column-gap'] = spacing(columnGap);
  if (rowGap !== undefined) vars['--salmon-masonry-own-row-gap'] = spacing(rowGap);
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
    const cells = Array.from(el.children) as HTMLElement[];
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
    // Read every height before writing a position: one reflow. offsetHeight ignores transforms.
    const heights = cells.map((cell) => cell.offsetHeight);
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
      const targets = new Set<Element>([el, ...el.children]);
      for (const target of watch.observed) {
        if (targets.has(target)) continue;
        watch.resize.unobserve(target);
        watch.observed.delete(target);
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
    <div {...rest} ref={setRef} className={className ? `salmon-masonry ${className}` : 'salmon-masonry'} style={computed}>
      {entries.map((entry) => entry.node)}
    </div>
  );
}

Masonry.Item = MasonryItem;
