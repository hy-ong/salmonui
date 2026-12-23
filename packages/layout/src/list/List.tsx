// List: the display list, a
// `<ul>` / `<ol>` with classes, no JavaScript behavior. Selection lists are
// `Listbox` (`@salmonui/dropdowns/listbox`). Renders in Server Components: the
// element (`Sized`) and the provider's empty state are client islands. Item layout (a leading
// `Avatar`, a trailing `Badge`) is CSS on `.salmon-list-item`: a flex row
// whose `.salmon-list-item-description` children wrap under the label. With a
// header, footer, border or loading state the list sits in a
// `.salmon-list-frame`; its DOM props stay on the `<ul>` / `<ol>`.

import { Children, cloneElement, isValidElement, type CSSProperties, type HTMLAttributes, type LiHTMLAttributes, type ReactElement, type ReactNode } from 'react';
import { Sized } from '@salmonui/core/internal/sized';
import { ConfigEmpty } from './config-empty.js';
import { spacing, type SpacingValue } from '../internal/spacing.js';

export interface ListProps<T = unknown> extends HTMLAttributes<HTMLUListElement | HTMLOListElement> {
  /** `<ol>` instead of `<ul>`. */
  readonly ordered?: boolean | undefined;
  /** Data of the items, rendered with `renderItem`. An empty array shows the empty state and no list. */
  readonly items?: readonly T[] | undefined;
  /** Renders one of `items` (replaces `children`). Anything but a `ListItem` element is wrapped in one; `null` leaves the item out. */
  readonly renderItem?: ((item: T, index: number) => ReactNode) | undefined;
  /** React key of a rendered item. Default: the key of the element `renderItem` returns, else the index. */
  readonly getItemKey?: ((item: T, index: number) => string | number) | undefined;
  /** Band above the list. Default: none. */
  readonly header?: ReactNode;
  /** Band below the list. Default: none. */
  readonly footer?: ReactNode;
  /** A "load more" control, centred below the list. Default: none. */
  readonly loadMore?: ReactNode;
  /** A pager, at the inline end below the list. Default: none. */
  readonly pagination?: ReactNode;
  /** Shown when `items` is empty and the list is not loading. Default: `ConfigProvider`'s `renderEmpty`, else an `EmptyState`; `null` shows nothing. */
  readonly empty?: ReactNode;
  /** A framed surface around the list and its bands. Default `false`. */
  readonly bordered?: boolean | undefined;
  /** Item padding. Default `'md'`. */
  readonly size?: 'sm' | 'md' | 'lg' | undefined;
  /** Lines between the items. Default `true`. */
  readonly dividers?: boolean | undefined;
  /** `'vertical'` puts an item's actions under its content. Default `'horizontal'`. */
  readonly layout?: 'horizontal' | 'vertical' | undefined;
  /** Grid of up to this many columns, dropping columns as the list narrows. Default: one item per row. */
  readonly columns?: number | undefined;
  /** Gap of the `columns` grid: spacing steps of 0.25rem, or a CSS length. Default `4`, 12px inside a container. */
  readonly gap?: SpacingValue | undefined;
  /** Sets `aria-busy`: skeleton rows without items, a dimmed list with them. Default `false`. */
  readonly loading?: boolean | undefined;
}

const el = (Tag: 'ul' | 'ol' | 'li', base: string, { className, ...rest }: HTMLAttributes<HTMLElement>): ReactElement => <Tag {...rest} className={className ? `${base} ${className}` : base} />;

const given = (node: ReactNode): boolean => node !== undefined && node !== null && node !== false;

const band = (name: string, node: ReactNode): ReactElement | null => (given(node) ? <div className={`salmon-list-${name}`}>{node}</div> : null);

const skeleton = (size: string | undefined, dividers: boolean): ReactElement => (
  <Sized as="div" className="salmon-list-skeleton" data-size={size} data-dividers={dividers ? undefined : 'false'} aria-hidden="true">
    {[0, 1, 2].map((row) => (
      <div key={row} className="salmon-list-skeleton-row">
        <span className="salmon-list-skeleton-circle" />
        <span className="salmon-list-skeleton-lines">
          <span className="salmon-list-skeleton-line" />
          <span className="salmon-list-skeleton-line" />
        </span>
      </div>
    ))}
  </Sized>
);

/** Display list (`.salmon-list`). */
export function List<T = unknown>(props: ListProps<T>): ReactElement | null {
  const { ordered, items, renderItem, getItemKey, header, footer, loadMore, pagination, empty, bordered, size, dividers, layout, columns, gap, loading, className, style, children, ...rest } = props;
  const none = items?.length === 0;
  const content =
    items && renderItem
      ? items.map((item, index) => {
          const node = renderItem(item, index);
          if (!given(node)) return null;
          const key = getItemKey ? getItemKey(item, index) : ((isValidElement(node) ? node.key : null) ?? index);
          return isValidElement(node) && node.type === ListItem ? (
            cloneElement(node, { key })
          ) : (
            <ListItem key={key}>{node}</ListItem>
          );
        })
      : children;
  const hasItems = !none && Children.toArray(content).length > 0;
  const skeletons = loading === true && !hasItems;
  const list =
    none || skeletons ? null : (
      <Sized
        as={ordered ? 'ol' : 'ul'}
        {...rest}
        style={columns === undefined ? style : ({ '--salmon-list-own-columns': columns, ...(gap === undefined ? null : { '--salmon-list-own-gap': spacing(gap) }), ...style } as CSSProperties)}
        className={className ? `salmon-list ${className}` : 'salmon-list'}
        data-size={size}
        data-dividers={dividers === false ? 'false' : undefined}
        data-layout={layout}
        data-columns={columns}
      >
        {content}
      </Sized>
    );
  // A given prop frames the list even while it is null or false, so toggling it does not remount the items.
  if (!none && [header, footer, loadMore, pagination, empty, loading, bordered].every((value) => value === undefined)) return list;
  return (
    <div className="salmon-list-frame" data-bordered={bordered ? '' : undefined} aria-busy={loading || undefined}>
      {band('header', header)}
      {skeletons ? skeleton(size, dividers !== false && columns === undefined) : list}
      {none && !loading ? empty === undefined ? <ConfigEmpty /> : band('empty', empty) : null}
      {band('footer', footer)}
      {band('load-more', loadMore)}
      {band('pagination', pagination)}
    </div>
  );
}

export interface ListItemProps extends LiHTMLAttributes<HTMLLIElement> {
  /** Controls at the end of the item (below the content in a `vertical` list), split by short lines. */
  readonly actions?: readonly ReactNode[] | undefined;
  /** Trailing content, at the inline end of the item. */
  readonly extra?: ReactNode;
}

/** One item (`.salmon-list-item`), a flex row for `Avatar`, text and trailing content. */
export function ListItem(props: ListItemProps): ReactElement {
  const { actions, extra, children, ...rest } = props;
  if (actions === undefined && extra === undefined) return el('li', 'salmon-list-item', { ...rest, children });
  return el('li', 'salmon-list-item', {
    ...rest,
    children: (
      <>
        <div className="salmon-list-item-main">{children}</div>
        {actions?.some(given) ? (
          <ul className="salmon-list-item-actions">
            {actions.map((action, index) => (given(action) ? <li key={index}>{action}</li> : null))}
          </ul>
        ) : null}
        {given(extra) ? <div className="salmon-list-item-extra">{extra}</div> : null}
      </>
    ),
  });
}

export interface ListItemMetaProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Leading picture, such as an `Avatar`. */
  readonly media?: ReactNode;
  /** Primary line. */
  readonly title?: ReactNode;
  /** Secondary line under the title. */
  readonly description?: ReactNode;
}

/** The picture, title and description of an item (`.salmon-list-item-meta`). */
export function ListItemMeta(props: ListItemMetaProps): ReactElement {
  const { media, title, description, className, children, ...rest } = props;
  return (
    <div {...rest} className={className ? `salmon-list-item-meta ${className}` : 'salmon-list-item-meta'}>
      {given(media) ? <div className="salmon-list-item-meta-media">{media}</div> : null}
      <div className="salmon-list-item-meta-content">
        {given(title) ? <div className="salmon-list-item-meta-title">{title}</div> : null}
        {given(description) ? <div className="salmon-list-item-meta-description">{description}</div> : null}
        {children}
      </div>
    </div>
  );
}

List.Item = ListItem;
List.Meta = ListItemMeta;
