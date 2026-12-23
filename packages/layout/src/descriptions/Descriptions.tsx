// Descriptions: the fields of one record as a `<dl>` of label and value pairs
// laid out in a CSS grid. No hooks, so it renders in React Server Components
// (the root is the `Sized` client island). Spans are computed for every breakpoint on the
// server and switched by media queries, so nothing is measured on the client.

import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode, Ref } from 'react';
import { Sized } from '@salmonui/core/internal/sized';
import { resolveSpans } from './rows.js';

/** Viewport breakpoints (`min-width`): 0, 40rem, 48rem, 64rem, 80rem, 96rem. */
export type DescriptionsBreakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/** One value, or one per breakpoint. A breakpoint left out keeps the value of the smaller one. */
export type DescriptionsResponsive<T> = T | { readonly [B in DescriptionsBreakpoint]?: T | undefined };

export type DescriptionsPart = 'header' | 'title' | 'extra' | 'list' | 'item' | 'label' | 'content';

export interface DescriptionsItem {
  /** React key; default the index. */
  readonly key?: string | number | undefined;
  /** The `<dt>`. Give every value a label: without one no `<dt>` is rendered and the value has no term. */
  readonly label?: ReactNode;
  /** The value, in the `<dd>`. */
  readonly children?: ReactNode;
  /** Columns the item takes. Default 1; `'filled'` takes the rest of its row. */
  readonly span?: DescriptionsResponsive<number> | 'filled' | undefined;
  /** Class of the item element. */
  readonly className?: string | undefined;
  /** Style of the item element. */
  readonly style?: CSSProperties | undefined;
  /** Extra classes of this item's label and content. */
  readonly classNames?: Partial<Record<'label' | 'content', string>> | undefined;
  /** Extra styles of this item's label and content. */
  readonly styles?: Partial<Record<'label' | 'content', CSSProperties>> | undefined;
}

export interface DescriptionsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
  /** The label and value pairs, in reading order. */
  readonly items: readonly DescriptionsItem[];
  /** Heading above the list, rendered as an `<h3>` (see `level`). */
  readonly title?: ReactNode;
  /** Heading level of the title. Default 3. */
  readonly level?: 1 | 2 | 3 | 4 | 5 | 6 | undefined;
  /** Content at the inline end of the header (actions). */
  readonly extra?: ReactNode;
  /** Number of columns. Default `{ base: 1, sm: 2, md: 3 }`. */
  readonly columns?: DescriptionsResponsive<number> | undefined;
  /** Draws a frame and cell borders, with a fill behind the labels. */
  readonly bordered?: boolean | undefined;
  /** Label beside the value (`'horizontal'`, default) or above it (`'vertical'`). */
  readonly layout?: 'horizontal' | 'vertical' | undefined;
  /** Spacing of rows and cells. Default `'md'`. */
  readonly size?: 'sm' | 'md' | 'lg' | undefined;
  /** Colon after each label. Default `true`; applies to the horizontal layout without borders. */
  readonly colon?: boolean | undefined;
  /** Extra classes of the parts. */
  readonly classNames?: Partial<Record<DescriptionsPart, string>> | undefined;
  /** Extra styles of the parts. */
  readonly styles?: Partial<Record<DescriptionsPart, CSSProperties>> | undefined;
  /** The root `<div>`. */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

const cx = (...names: (string | undefined)[]): string => names.filter(Boolean).join(' ');

const BREAKPOINTS: readonly DescriptionsBreakpoint[] = ['base', 'sm', 'md', 'lg', 'xl', '2xl'];
const DEFAULT_COLUMNS: DescriptionsResponsive<number> = { base: 1, sm: 2, md: 3 };

/** The value in effect at each of `BREAKPOINTS`; 1 below the first one given. */
function perBreakpoint(value: DescriptionsResponsive<number>): number[] {
  let current = 1;
  return BREAKPOINTS.map((b) => (current = typeof value === 'number' ? value : (value[b] ?? current)));
}

const present = (node: ReactNode): boolean => node != null && node !== false && node !== '';

/**
 * The fields of a record (`.salmon-descriptions`): an optional header with
 * `title` and `extra`, then a `<dl>` with one `.salmon-descriptions-item`
 * holding a `<dt>` and a `<dd>` per entry of `items`.
 *
 * The title names the list: with an `id` the heading gets the id `<id>-title`
 * and the `<dl>` `aria-labelledby` it; without one a string or number title
 * becomes the `aria-label`. An `aria-label` or `aria-labelledby` passed in
 * wins and is set on the `<dl>`. (No hook, so no generated id.)
 */
export function Descriptions(props: DescriptionsProps): ReactElement {
  const {
    items,
    title,
    level = 3,
    extra,
    columns = DEFAULT_COLUMNS,
    bordered = false,
    layout = 'horizontal',
    size,
    colon = true,
    classNames,
    styles,
    className,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    ...rest
  } = props;
  const Heading = `h${level}` as const;
  const hasTitle = present(title);
  const hasExtra = present(extra);
  const titleId = hasTitle && rest.id ? `${rest.id}-title` : undefined;
  const named = ariaLabel !== undefined || ariaLabelledBy !== undefined;
  const name = named
    ? { 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy }
    : titleId
      ? { 'aria-labelledby': titleId }
      : hasTitle && (typeof title === 'string' || typeof title === 'number')
        ? { 'aria-label': String(title) }
        : undefined;

  const cols = perBreakpoint(columns);
  // A bordered horizontal item spans a label track and a content track per column.
  const tracks = bordered && layout === 'horizontal' ? 2 : 1;
  const wanted = items.map((item) => (item.span === 'filled' ? undefined : perBreakpoint(item.span ?? 1)));
  const spans = BREAKPOINTS.map((_, b) =>
    resolveSpans(
      wanted.map((span) => ({ span: span ? span[b]! : 'filled' })),
      cols[b]!,
    ),
  );
  const columnVars = Object.fromEntries(BREAKPOINTS.map((b, i) => [`--salmon-descriptions-own-columns-${b}`, cols[i]!]));
  // Only the breakpoints that change an item's span are written; the stylesheet falls back to the smaller one.
  const spanVars = (index: number): Record<string, number> => {
    const vars: Record<string, number> = {};
    BREAKPOINTS.forEach((b, i) => {
      const span = spans[i]![index]!;
      if (i === 0 || span !== spans[i - 1]![index]) vars[`--salmon-descriptions-own-span-${b}`] = span * tracks;
    });
    return vars;
  };

  return (
    <Sized
      as="div"
      fallback="md"
      {...rest}
      className={cx('salmon-descriptions', className)}
      data-size={size}
      data-layout={layout}
      data-bordered={bordered || undefined}
      data-colon={(colon && !bordered && layout === 'horizontal') || undefined}
    >
      {hasTitle || hasExtra ? (
        <div className={cx('salmon-descriptions-header', classNames?.header)} style={styles?.header}>
          {hasTitle ? (
            <Heading id={titleId} className={cx('salmon-descriptions-title', classNames?.title)} style={styles?.title}>
              {title}
            </Heading>
          ) : null}
          {hasExtra ? (
            <div className={cx('salmon-descriptions-extra', classNames?.extra)} style={styles?.extra}>
              {extra}
            </div>
          ) : null}
        </div>
      ) : null}
      <dl {...name} className={cx('salmon-descriptions-list', classNames?.list)} style={{ ...styles?.list, ...columnVars } as CSSProperties}>
        {items.map((item, index) => (
          <div
            key={item.key ?? index}
            className={cx('salmon-descriptions-item', classNames?.item, item.className)}
            style={{ ...styles?.item, ...item.style, ...spanVars(index) } as CSSProperties}
          >
            {present(item.label) ? (
              <dt className={cx('salmon-descriptions-label', classNames?.label, item.classNames?.label)} style={{ ...styles?.label, ...item.styles?.label }}>
                {item.label}
              </dt>
            ) : null}
            <dd className={cx('salmon-descriptions-content', classNames?.content, item.classNames?.content)} style={{ ...styles?.content, ...item.styles?.content }}>
              {item.children}
            </dd>
          </div>
        ))}
      </dl>
    </Sized>
  );
}
