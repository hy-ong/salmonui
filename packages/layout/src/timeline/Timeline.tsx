// Timeline: an `<ol>` of `<li>` items,
// list semantics, no APG pattern. No hooks or context, so it renders in
// React Server Components. `items` and `Timeline.Item` children produce the
// same markup.

import { Children, type CSSProperties, type HTMLAttributes, type LiHTMLAttributes, type ReactElement, type ReactNode } from 'react';

export type TimelineTone = 'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'danger';

const cx = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

/** One entry of the `items` array. */
export interface TimelineItemData {
  readonly content?: ReactNode;
  /** Content on the other side of the marker. */
  readonly opposite?: ReactNode;
  /** Replaces the default dot (an icon, an avatar). */
  readonly marker?: ReactNode;
  readonly tone?: TimelineTone | undefined;
  readonly disabled?: boolean | undefined;
  /** In progress: see `TimelineItemProps.loading`. Default `false`. */
  readonly loading?: boolean | undefined;
  /** Side of the line for this item's content: see `TimelineItemProps.placement`. */
  readonly placement?: 'start' | 'end' | undefined;
  /** CSS color of the marker: see `TimelineItemProps.color`. */
  readonly color?: string | undefined;
  readonly className?: string | undefined;
  /** React key; default the index. */
  readonly key?: string | number | undefined;
}

export interface TimelineItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'content'> {
  readonly children?: ReactNode;
  readonly opposite?: ReactNode;
  readonly marker?: ReactNode;
  /** Default `'neutral'`. */
  readonly tone?: TimelineTone | undefined;
  /** Muted style and `aria-disabled`. */
  readonly disabled?: boolean | undefined;
  /** In progress: a spinner instead of the dot (unless `marker` is given), `aria-busy` and a dashed line after the item. Default `false`. */
  readonly loading?: boolean | undefined;
  /** Side of the line for this item's content, over the Timeline's `align` (vertical only). Default: follows `align`. */
  readonly placement?: 'start' | 'end' | undefined;
  /** Any CSS color for the dot and marker, over `tone`; `disabled` still mutes it. Default: the tone's color. */
  readonly color?: string | undefined;
}

/** One item (`.salmon-timeline-item`): opposite content, the marker with its connector, the content. */
export function TimelineItem(props: TimelineItemProps): ReactElement {
  const { children, opposite, marker, tone = 'neutral', disabled, loading, placement, color, className, ...rest } = props;
  return (
    <li
      {...rest}
      // Merged only with a color, so the user's `style` stays as it was otherwise.
      {...(color ? { style: { ...rest.style, '--salmon-timeline-color': color } as CSSProperties } : undefined)}
      className={cx('salmon-timeline-item', className)}
      data-tone={tone}
      data-placement={placement}
      data-color={color ? '' : undefined}
      aria-disabled={disabled || undefined}
      aria-busy={loading || undefined}
    >
      <div className="salmon-timeline-opposite">{opposite}</div>
      <div className="salmon-timeline-marker" aria-hidden="true">
        {marker ?? <span className={loading ? 'salmon-timeline-spinner' : 'salmon-timeline-dot'} />}
      </div>
      <div className="salmon-timeline-content">{children}</div>
    </li>
  );
}

export interface TimelineProps extends HTMLAttributes<HTMLOListElement> {
  /** Data form of the items; wins over `children`. */
  readonly items?: readonly TimelineItemData[] | undefined;
  /** Renders each `items` entry; default its `content`. */
  readonly renderItem?: ((item: TimelineItemData, state: { index: number; first: boolean; last: boolean }) => ReactNode) | undefined;
  /** `Timeline.Item` children. */
  readonly children?: ReactNode;
  /** Default `'vertical'`. */
  readonly orientation?: 'vertical' | 'horizontal' | undefined;
  /** Side of the content relative to the line: `'end'` (default), `'start'`, `'alternate'`, `'alternateReverse'`; logical, follows `dir`. */
  readonly align?: 'start' | 'end' | 'alternate' | 'alternateReverse' | undefined;
  /** Reverses the DOM order, so reading order matches the visual order. */
  readonly reverse?: boolean | undefined;
  /**
   * Adds a last item in progress (first with `reverse`) with this content;
   * `true` shows the spinner alone. Default: none (also for `false` and `null`).
   */
  readonly pending?: ReactNode;
  /** Replaces the spinner of the `pending` item. */
  readonly pendingMarker?: ReactNode;
  /** Width of the `opposite` column when vertical; a number is px. Default: as wide as its widest content. */
  readonly oppositeSize?: number | string | undefined;
  /** `'filled'` (default) or `'outlined'` (hollow dots). */
  readonly variant?: 'filled' | 'outlined' | undefined;
}

/** Timeline (`.salmon-timeline`, `data-orientation`, `data-align`). */
export function Timeline(props: TimelineProps): ReactElement {
  const { items, renderItem, children, orientation = 'vertical', align = 'end', reverse, pending, pendingMarker, oppositeSize, variant, className, ...rest } = props;
  let list: ReactNode[];
  if (items) {
    const n = items.length;
    list = items.map((item, index) => (
      <TimelineItem key={item.key ?? index} opposite={item.opposite} marker={item.marker} tone={item.tone} disabled={item.disabled} loading={item.loading} placement={item.placement} color={item.color} className={item.className}>
        {renderItem ? renderItem(item, { index, first: index === 0, last: index === n - 1 }) : item.content}
      </TimelineItem>
    ));
  } else list = Children.toArray(children);
  if (pending !== undefined && pending !== null && pending !== false) {
    // `data-pending` lets the stylesheet dash the line that leads to it.
    list.push(
      <TimelineItem key="salmon-timeline-pending" data-pending="" loading marker={pendingMarker}>
        {pending === true ? null : pending}
      </TimelineItem>,
    );
  }
  if (reverse) list.reverse();
  return (
    <ol
      {...rest}
      {...(oppositeSize !== undefined
        ? { style: { ...rest.style, '--salmon-timeline-opposite-size': typeof oppositeSize === 'number' ? `${oppositeSize}px` : oppositeSize } as CSSProperties }
        : undefined)}
      className={cx('salmon-timeline', className)}
      data-orientation={orientation}
      data-align={align}
      data-variant={variant === 'outlined' ? 'outlined' : undefined}
    >
      {list}
    </ol>
  );
}

Timeline.Item = TimelineItem;
