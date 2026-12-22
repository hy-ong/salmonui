// Card: plain elements with classes,
// no hooks, no context, no 'use client', so every part renders in React
// Server Components. The parts are typed wrappers over the card classes.

import { Children, type CSSProperties, type HTMLAttributes, type ReactElement, type ReactNode } from 'react';

const cx = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

const given = (node: ReactNode): boolean => node !== undefined && node !== null && node !== false;

/** Props `Card` computes for its root (spread them in `render`). */
export type CardRenderProps = HTMLAttributes<HTMLElement> & {
  readonly 'data-orientation': 'vertical' | 'horizontal';
  readonly 'data-padding'?: 'none' | 'sm' | 'md' | 'lg' | undefined;
  /** Marks the frame a Data Grid or Table inside fills edge to edge. */
  readonly 'data-salmon-frame': 'card';
};

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /**
   * Title of a header. With any of `title`, `extra`, `cover` and `actions` the
   * Card builds its parts: a header, the cover, a `Card.Body` around the
   * children, and the actions. Without them the children are the parts.
   */
  readonly title?: ReactNode;
  /** Content at the inline end of the header (a link, a menu button). */
  readonly extra?: ReactNode;
  /** An `<img>` or `<video>` edge to edge between the header and the body, in a `Card.Media`. */
  readonly cover?: ReactNode;
  /** Buttons below the body, in a `Card.Actions`. */
  readonly actions?: ReactNode | readonly ReactNode[];
  /** Shows a skeleton in place of the body (`aria-busy`). Without the props above it replaces all children. */
  readonly loading?: boolean | undefined;
  /** Lifts the card with a shadow while the pointer is over it. */
  readonly hoverable?: boolean | undefined;
  /** `'outlined'` (default) has a border; `'borderless'` has none. */
  readonly variant?: 'outlined' | 'borderless' | undefined;
  /** The look of a card inside another card's body: a header band in the header color, on the raised surface. */
  readonly inner?: boolean | undefined;
  /** `'vertical'` (default) stacks the parts; `'horizontal'` puts media and content side by side. */
  readonly orientation?: 'vertical' | 'horizontal' | undefined;
  /**
   * Padding of the header, body and actions: `'none'`, `'sm'` (0.75rem),
   * `'md'` (1rem) or `'lg'` (1.5rem) on both axes. Default the
   * `--salmon-card-padding-block` / `--salmon-card-padding-inline`
   * variables, else 12px on both axes.
   */
  readonly padding?: 'none' | 'sm' | 'md' | 'lg' | undefined;
  /** Renders another root element (`<article>`, a link) with the computed props. Default `<div>`. */
  readonly render?: ((props: CardRenderProps) => ReactElement) | undefined;
}

/** Card root (`.salmon-card`): the parts as children, or built from `title`, `extra`, `cover` and `actions`. */
export function Card(props: CardProps): ReactElement {
  const { orientation = 'vertical', padding, title, extra, cover, actions, loading, hoverable, variant, inner, render, className, children, ...rest } = props;
  // toArray gives the elements of an array keys and drops empty ones.
  const buttons = Children.toArray(actions as ReactNode);
  const parts = [title, extra, cover].some(given) || buttons.length > 0;
  const computed = {
    ...rest,
    ...(loading ? { 'aria-busy': true } : null),
    className: cx('salmon-card', className),
    'data-orientation': orientation,
    'data-padding': padding,
    'data-salmon-frame': 'card',
    'data-variant': variant === 'borderless' ? variant : undefined,
    'data-hoverable': hoverable ? '' : undefined,
    'data-inner': inner ? '' : undefined,
    children: parts ? (
      <>
        {given(title) || given(extra) ? <CardHeader extra={extra}>{given(title) ? <CardTitle>{title}</CardTitle> : null}</CardHeader> : null}
        {given(cover) ? <CardMedia>{cover}</CardMedia> : null}
        {loading || given(children) ? <CardBody loading={loading}>{children}</CardBody> : null}
        {buttons.length ? <CardActions>{buttons}</CardActions> : null}
      </>
    ) : loading ? (
      <CardBody loading />
    ) : (
      children
    ),
  } satisfies CardRenderProps & Record<string, unknown>;
  return render ? render(computed) : <div {...computed} />;
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Leading media (an `Avatar`, an `<img>`, an icon) before the caption. */
  readonly media?: ReactNode;
  /** Content at the inline end, after the caption (a link, a menu button). */
  readonly extra?: ReactNode;
}

/** Header (`.salmon-card-header`): optional `media`, a caption holding the title and description, and `extra`. */
export function CardHeader(props: CardHeaderProps): ReactElement {
  const { media, extra, className, children, ...rest } = props;
  return (
    <div {...rest} className={cx('salmon-card-header', className)}>
      {media === undefined ? null : <div className="salmon-card-header-media">{media}</div>}
      <div className="salmon-card-header-caption">{children}</div>
      {given(extra) ? <div className="salmon-card-header-extra">{extra}</div> : null}
    </div>
  );
}

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Heading level. Default 3. */
  readonly level?: 1 | 2 | 3 | 4 | 5 | 6 | undefined;
}

/** Title (`.salmon-card-title`), a heading (`<h3>` by default). */
export function CardTitle({ level = 3, ...props }: CardTitleProps): ReactElement {
  return part(`h${level}`, 'title', props);
}

/** Subtitle / description (`.salmon-card-description`, a `<p>`). */
export function CardDescription(props: HTMLAttributes<HTMLParagraphElement>): ReactElement {
  return part('p', 'description', props);
}

/** A plain part element: `<Tag class="salmon-card-<name> ...">`. */
function part(Tag: 'p' | 'div' | 'hr' | `h${number}`, name: string, props: HTMLAttributes<HTMLElement>): ReactElement {
  const T = Tag as 'div';
  return <T {...props} className={cx(`salmon-card-${name}`, props.className)} />;
}

export interface CardMediaProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Text overlaid on the bottom of the media. */
  readonly title?: ReactNode;
}

/** Full-bleed media slot (`.salmon-card-media`): put an `<img>` or `<video>` inside; `title` overlays it. */
export function CardMedia(props: CardMediaProps): ReactElement {
  const { title, className, children, ...rest } = props;
  return (
    <div {...rest} className={cx('salmon-card-media', className)}>
      {children}
      {title === undefined ? null : <div className="salmon-card-media-title">{title}</div>}
    </div>
  );
}

export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  /** Shows a skeleton in place of the children (`aria-busy`). */
  readonly loading?: boolean | undefined;
}

/** Content (`.salmon-card-body`). */
export function CardBody({ loading, ...props }: CardBodyProps): ReactElement {
  const frame = { ...props, 'data-salmon-frame': 'body' } as HTMLAttributes<HTMLElement>;
  return part('div', 'body', loading ? { ...frame, 'aria-busy': true, children: SKELETON } : frame);
}

const SKELETON = (
  <div className="salmon-card-skeleton" aria-hidden="true">
    <span />
    <span />
    <span />
  </div>
);

export interface CardGridProps extends HTMLAttributes<HTMLDivElement> {
  /** The most columns, when the card is wide enough. Default 3. */
  readonly columns?: number | undefined;
}

/** Cells edge to edge with a line between them (`.salmon-card-grid`), directly in the Card: `Card.GridItem` children. */
export function CardGrid({ columns, style, ...props }: CardGridProps): ReactElement {
  return part('div', 'grid', { ...props, style: columns === undefined ? style : ({ '--salmon-card-own-columns': columns, ...style } as CSSProperties) });
}

export interface CardGridItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Highlights the cell while the pointer is over it. Default `true`. */
  readonly hoverable?: boolean | undefined;
}

/** One cell of a `Card.Grid` (`.salmon-card-grid-item`), with the card's padding. */
export function CardGridItem({ hoverable = true, ...props }: CardGridItemProps): ReactElement {
  return part('div', 'grid-item', { ...props, 'data-hoverable': hoverable ? '' : undefined } as HTMLAttributes<HTMLElement>);
}

export interface CardActionsProps extends HTMLAttributes<HTMLDivElement> {
  /** `'horizontal'` (default) or `'vertical'` (stacked full-width actions). */
  readonly orientation?: 'horizontal' | 'vertical' | undefined;
}

/** Action area (`.salmon-card-actions`) for `Button` elements. */
export function CardActions(props: CardActionsProps): ReactElement {
  const { orientation = 'horizontal', ...rest } = props;
  return part('div', 'actions', { ...rest, 'data-orientation': orientation } as HTMLAttributes<HTMLElement>);
}

/** Separator (`.salmon-card-separator`, an `<hr>`). */
export function CardSeparator(props: HTMLAttributes<HTMLHRElement>): ReactElement {
  return part('hr', 'separator', props);
}

Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Description = CardDescription;
Card.Media = CardMedia;
Card.Body = CardBody;
Card.Grid = CardGrid;
Card.GridItem = CardGridItem;
Card.Actions = CardActions;
Card.Separator = CardSeparator;
