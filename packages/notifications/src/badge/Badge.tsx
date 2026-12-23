// Badge: one server-safe component with two modes.
// No hooks and no browser globals, so it renders in React Server Components;
// the size of `ConfigProvider` is read by client islands (`Sized`, rendered.tsx).
import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode, Ref } from 'react';
import { Sized } from '@salmonui/core/internal/sized';
import { RenderedBadge } from './rendered.js';

/** Color role: the neutral scale plus the five theme seeds. */
export type BadgeTone = 'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'danger';
/**
 * Visual weight. `'dot'` (inline mode only) is a status label: a small
 * decorative dot in the tone color before plain text, as in a table cell.
 */
export type BadgeVariant = 'soft' | 'solid' | 'outline' | 'dot';
/** Corner shape. */
export type BadgeShape = 'rounded' | 'pill' | 'circle';
/** Corner of the host an overlay badge sits on; logical, mirrored under `dir="rtl"`. */
export type BadgePlacement = 'topEnd' | 'topStart' | 'bottomEnd' | 'bottomStart';
/** `'circular'` pulls the overlay inward for round hosts such as avatars. */
export type BadgeOverlap = 'rectangular' | 'circular';
/** `'sm'` is 16px high, `'md'` 20px. */
export type BadgeSize = 'sm' | 'md';
/** Top corner of the host a ribbon hangs on; logical, mirrored under `dir="rtl"`. */
export type BadgeRibbonPlacement = 'start' | 'end';

/**
 * Props `render` receives: class name,
 * `data-*` hooks, `style`, every other DOM prop, `ref` and `children`.
 * Spread all of them onto the returned element.
 */
export type BadgeRenderProps = HTMLAttributes<HTMLElement> & {
  ref?: Ref<never> | undefined;
  [dataAttribute: `data-${string}`]: string | number | undefined;
};

interface BadgeCommonProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'content' | 'children'> {
  /** Color role. Default `'neutral'`. */
  tone?: BadgeTone | undefined;
  /** Corner shape. Default `'rounded'` inline, `'pill'` for overlay badges. */
  shape?: BadgeShape | undefined;
  /** Any CSS color; wins over the color of `tone`. */
  color?: string | undefined;
  /** Default the size of `ConfigProvider` (`'lg'` shows as `'md'`), else `'md'`. */
  size?: BadgeSize | undefined;
  /** The root element: the badge inline, the host wrapper in overlay mode. */
  ref?: Ref<HTMLSpanElement> | undefined;
}

/** Inline mode: `children` is the badge text. */
export interface BadgeInlineProps extends BadgeCommonProps {
  /** Visual weight. Default `'soft'`; `'dot'` is a status dot before the text (the dot is decorative, the text carries the meaning). */
  variant?: BadgeVariant | undefined;
  /** The badge text. */
  children?: ReactNode;
  /** Pulses the dot of `variant="dot"`. */
  processing?: boolean | undefined;
  /** Renders another element (a link, a router link) with the computed props. */
  render?: ((props: BadgeRenderProps) => ReactElement) | undefined;
  content?: never;
  dot?: false | undefined;
  max?: never;
  placement?: never;
  overlap?: never;
  invisible?: never;
  label?: never;
  locale?: never;
  showZero?: never;
  offset?: never;
}

interface BadgeOverlayBase extends BadgeCommonProps {
  /** Visual weight. Default `'solid'`. */
  variant?: Exclude<BadgeVariant, 'dot'> | undefined;
  /** The host element the badge sits on (a button, an avatar, an icon). */
  children?: ReactNode;
  /** Numbers above `max` render as `` `${max}+` `` with locale digits. Default `99`; `Infinity` removes the cap. */
  max?: number | undefined;
  /** Corner of the host. Default `'topEnd'` (logical). */
  placement?: BadgePlacement | undefined;
  /** Default `'rectangular'`; `'circular'` for round hosts. */
  overlap?: BadgeOverlap | undefined;
  /** Hides and silences the badge without changing layout. */
  invisible?: boolean | undefined;
  /** Locale for number digits. Default `'en-US'`, so server and client agree. */
  locale?: string | undefined;
  /** Shows the badge for a `content` of `0`. Default `false`. */
  showZero?: boolean | undefined;
  /** Moves the badge by pixels: positive values go towards the inline end and down. */
  offset?: readonly [inline: number, block: number] | undefined;
  render?: undefined;
}

/**
 * Overlay mode, selected by the presence of the `content` or `dot` prop. `content` of `null`, `undefined`, `false` or `''` hides
 * the badge like `invisible`, and so does `0` unless `showZero` is set.
 * Without `children` the badge stands on its own.
 */
export type BadgeOverlayProps = BadgeOverlayBase &
  (
    | {
        /** The count or short text on the host. */
        content: ReactNode;
        dot?: false | undefined;
        /** Accessible text that replaces the visible content for assistive technology, for example `"5 unread"`. */
        label?: string | undefined;
        processing?: never;
      }
    | {
        content?: undefined;
        /** A small dot without text. */
        dot: true;
        /**
         * Accessible text for the dot, for example `"Online"`. Without it a string `title` is used;
         * without both the dot is decorative and the host's own name has to carry the meaning.
         */
        label?: string | undefined;
        /** Pulses the dot. */
        processing?: boolean | undefined;
      }
  );

export type BadgeProps = BadgeInlineProps | BadgeOverlayProps;

const cx = (system: string, className: string | undefined) => (className ? `${system} ${className}` : system);
const colorStyle = (color: string) => ({ '--salmon-badge-c': color }) as CSSProperties;

/**
 * Badge. Inline (`<Badge tone="success">Paid</Badge>`) it is a text label,
 * or a status with `variant="dot"`; with `content` or `dot` it overlays its `children` at a logical corner.
 * Styling hooks: `.salmon-badge` with `data-tone`, `data-variant`,
 * `data-shape`, `data-size`, `data-color`, `data-dot`, `data-processing`; overlay hosts are
 * `.salmon-badge-host` with `data-placement`, `data-overlap` and `data-standalone`. To fit the
 * 0.5 KB budget a `data-*` hook is written only when its prop is set; the
 * stylesheet applies the defaults when it is absent.
 */
export function Badge(props: BadgeProps): ReactElement {
  // `ref` and `style` stay in `rest` and reach the root through the spread.
  const { tone, variant, shape, color, size, processing, children, className, content, dot, max, placement, overlap, invisible, label, locale, showZero, offset, render, ...rest } = props as Omit<BadgeOverlayBase, 'render'> & {
    content?: ReactNode;
    dot?: boolean;
    label?: string;
    processing?: boolean;
    render?: BadgeInlineProps['render'];
  };
  const own = { 'data-tone': tone, 'data-variant': variant, 'data-shape': shape, 'data-size': size, 'data-color': color ? '' : undefined, 'data-processing': processing || undefined };
  if (!('content' in props || dot)) {
    const inline = { ...rest, className: cx('salmon-badge', className), ...own, children } as BadgeRenderProps;
    if (color) inline.style = { ...rest.style, ...colorStyle(color) };
    if (!render) return <Sized as="span" {...(inline as HTMLAttributes<HTMLElement>)} data-size={size} />;
    return size ? render(inline) : <RenderedBadge>{render(inline)}</RenderedBadge>;
  }
  const hidden = invisible || !(dot || content || (showZero && content === 0));
  // A dot has no text of its own: `label`, else a string `title`, else it is decorative.
  const text = label || (dot ? rest.title : undefined);
  const style = color || offset ? ({ ...(color && colorStyle(color)), ...(offset && { '--salmon-badge-dx': `${offset[0]}px`, '--salmon-badge-dy': `${offset[1]}px` }) } as CSSProperties) : undefined;
  // Locale digits, capped: 120 with max 99 is "99+". `toLocaleString`
  // instead of internal/format.ts `formatCount` keeps the subpath in budget.
  const cap = max ?? 99;
  return (
    <span {...rest} className={cx('salmon-badge-host', className)} data-placement={placement} data-overlap={overlap} data-standalone={children == null || children === false ? '' : undefined}>
      {children}
      <Sized as="span" className="salmon-badge" {...own} data-dot={dot || undefined} style={style} hidden={hidden} aria-hidden={dot || label ? true : undefined}>
        {typeof content === 'number' ? content > cap ? `${cap.toLocaleString(locale ?? 'en-US')}+` : content.toLocaleString(locale ?? 'en-US') : content}
      </Sized>
      {text && !hidden ? <span className="salmon-visually-hidden">{text}</span> : null}
    </span>
  );
}

export interface BadgeRibbonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  /** The ribbon text. */
  text?: ReactNode;
  /** Color role. Default `'primary'`. */
  tone?: BadgeTone | undefined;
  /** Any CSS color; wins over the color of `tone`. */
  color?: string | undefined;
  /** Top corner of the host. Default `'end'` (logical). */
  placement?: BadgeRibbonPlacement | undefined;
  /** The host wrapper. */
  ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * A ribbon across a top corner of its `children` (a card). Server-safe like
 * `Badge`. `className`, `style`, `ref` and every other DOM prop go to the host
 * (`.salmon-badge-ribbon-host`); the ribbon is `.salmon-badge-ribbon` with
 * `data-tone`, `data-color` and `data-placement`.
 */
export function BadgeRibbon({ text, tone, color, placement, children, className, ...rest }: BadgeRibbonProps): ReactElement {
  return (
    <div {...rest} className={cx('salmon-badge-ribbon-host', className)}>
      {children}
      <div className="salmon-badge-ribbon" data-tone={tone} data-color={color ? '' : undefined} data-placement={placement} style={color ? colorStyle(color) : undefined}>
        {text}
      </div>
    </div>
  );
}
