// Avatar and AvatarGroup. Server
// friendly: no hooks here; the size default (`Sized`), the image error fallback and the text
// fitting are the client islands in core, `./image.tsx` and `./fit-text.tsx`. The image is rendered first, layered over the initials, so
// cached images never flash and server and client markup match.

import { Children, type CSSProperties, type HTMLAttributes, type ImgHTMLAttributes, type ReactElement, type ReactNode } from 'react';
import { Sized } from '@salmonui/core/internal/sized';
import { FitText } from './fit-text.js';
import { AvatarImage } from './image.js';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'square' | 'circle';
export type AvatarTone = 'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'danger';
/** `'soft'` (default): a tinted fill with tone text. `'solid'`: the tone fill with on-color text (neutral: gray with white). */
export type AvatarVariant = 'soft' | 'solid';

/** A px size per viewport breakpoint (40, 48, 64, 80 and 96rem); a missing one keeps the one below it, `base` 40. */
export interface AvatarResponsiveSize {
  readonly base?: number | undefined;
  readonly sm?: number | undefined;
  readonly md?: number | undefined;
  readonly lg?: number | undefined;
  readonly xl?: number | undefined;
  readonly '2xl'?: number | undefined;
}

const BREAKPOINTS = ['base', 'sm', 'md', 'lg', 'xl', '2xl'] as const;

const responsiveVars = (size: AvatarResponsiveSize): Record<string, string> => {
  let px = 40;
  return Object.fromEntries(BREAKPOINTS.map((point) => [`--salmon-avatar-size-${point}`, `${(px = size[point] ?? px)}px`]));
};

const cx = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

/**
 * Initials of a name: the first letter of the first and of the last word
 * (one letter for a single word), upper-cased for `locale`.
 */
export function initialsOf(name: string, locale?: string | readonly string[]): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return '';
  const first = Array.from(words[0] as string)[0] ?? '';
  const last = words.length > 1 ? (Array.from(words[words.length - 1] as string)[0] ?? '') : '';
  return (first + last).toLocaleUpperCase(locale as string | string[] | undefined);
}

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Image URL; layered over the initials and hidden when it fails to load. */
  readonly src?: string | undefined;
  /** Accessible name of the image (wins over `name`). */
  readonly alt?: string | undefined;
  /** Person or entity name: the initials and the accessible name. */
  readonly name?: string | undefined;
  /** Locale for upper-casing the initials (default: the runtime's default locale). */
  readonly locale?: string | readonly string[] | undefined;
  /** Content shown without initials (an icon), decorative. */
  readonly fallback?: ReactNode;
  /** Overrides the initials text. */
  readonly children?: ReactNode;
  /** A named size (default `'md'`), a size in px such as `22`, or px sizes per breakpoint; the initials scale with it. */
  readonly size?: AvatarSize | number | AvatarResponsiveSize | undefined;
  /** Default `'square'` (rounded rectangle). */
  readonly shape?: AvatarShape | undefined;
  /** Default `'neutral'`; colors come from the theme seeds. */
  readonly tone?: AvatarTone | undefined;
  /** Default `'soft'`; `'solid'` fills with the tone color. */
  readonly variant?: AvatarVariant | undefined;
  /** `srcset` of the image (default: none). */
  readonly srcSet?: string | undefined;
  /** `sizes` of the image (default: none). */
  readonly sizes?: string | undefined;
  /** `crossorigin` of the image (default: none). */
  readonly crossOrigin?: ImgHTMLAttributes<HTMLImageElement>['crossOrigin'] | undefined;
  /** Goes to the image when there is one, else to the span (default: the browser's). */
  readonly draggable?: HTMLAttributes<HTMLSpanElement>['draggable'] | undefined;
  /** Called when the image fails to load; return `false` to keep it shown. A server component cannot pass a function. */
  readonly onImageError?: (() => boolean | void) | undefined;
  /** Least space in px on each side of text longer than two characters, which shrinks to fit. Default `4`. */
  readonly gap?: number | undefined;
}

/**
 * Avatar (`.salmon-avatar`, `data-size`, `data-shape`, `data-tone`, `data-variant`). With
 * `alt` or `name` it is an image (`role="img"`, `aria-label`); otherwise it
 * is decorative (`aria-hidden`), for use inside a labelled control.
 */
export function Avatar(props: AvatarProps): ReactElement {
  const { src, alt, name, locale, fallback, children, size, shape = 'square', tone = 'neutral', variant, className, style, srcSet, sizes, crossOrigin, draggable, onImageError, gap = 4, ...rest } = props;
  const label = alt ?? name;
  const long = (typeof children === 'string' || typeof children === 'number') && Array.from(String(children)).length > 2;
  const text = long ? <FitText gap={gap}>{children}</FitText> : (children ?? (name ? initialsOf(name, locale) : null) ?? fallback);
  const image = Boolean(src || srcSet);
  const named = size === undefined || typeof size === 'string';
  const vars = named ? null : typeof size === 'number' ? { '--salmon-avatar-size': `${size}px` } : responsiveVars(size);
  return (
    <Sized
      as="span"
      fallback="md"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
      draggable={image ? undefined : draggable}
      style={vars ? ({ ...vars, ...style } as CSSProperties) : style}
      className={cx('salmon-avatar', className)}
      data-size={named ? size : null}
      data-shape={shape}
      data-tone={tone}
      data-variant={variant === 'solid' ? variant : undefined}
      data-responsive={typeof size === 'object' ? '' : undefined}
    >
      <span className="salmon-avatar-fallback" aria-hidden="true">
        {text}
      </span>
      {image ? (
        <AvatarImage src={src} srcSet={srcSet} sizes={sizes} crossOrigin={crossOrigin} draggable={draggable} onImageError={onImageError} className="salmon-avatar-image" />
      ) : null}
    </Sized>
  );
}

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** `Avatar` children, stacked with an overlap. */
  readonly children?: ReactNode;
  /** Show at most this many avatars; the rest become one `+N` avatar. */
  readonly max?: number | undefined;
  /** Size (named, px or per breakpoint) and shape of the `+N` avatar. Defaults `'md'` / `'circle'`. */
  readonly size?: AvatarSize | number | AvatarResponsiveSize | undefined;
  readonly shape?: AvatarShape | undefined;
  /** Wraps the `+N` avatar, e.g. in a popover showing the `hidden` children. Default: the avatar alone. */
  readonly renderOverflow?: ((hidden: readonly ReactNode[], avatar: ReactElement) => ReactNode) | undefined;
  /** Appearance of the `+N` avatar (default: neutral, soft). */
  readonly overflowProps?: Pick<AvatarProps, 'tone' | 'variant' | 'className' | 'style'> | undefined;
  readonly localeText?: { readonly more?: ((count: number) => string) | undefined } | undefined;
}

/** Overlapping avatars (`.salmon-avatar-group`, `role="group"`) with a `+N` overflow avatar. */
export function AvatarGroup(props: AvatarGroupProps): ReactElement {
  const { children, max, size, shape = 'circle', renderOverflow, overflowProps, localeText, className, ...rest } = props;
  const all = Children.toArray(children);
  const shown = max !== undefined && all.length > max ? all.slice(0, Math.max(0, max)) : all;
  const extra = all.length - shown.length;
  const overflow =
    extra > 0 ? (
      <Avatar {...overflowProps} size={size} shape={shape} alt={(localeText?.more ?? ((n: number) => `${n} more`))(extra)} className={cx('salmon-avatar-overflow', overflowProps?.className)}>
        {`+${extra}`}
      </Avatar>
    ) : null;
  return (
    <div role="group" {...rest} className={cx('salmon-avatar-group', className)}>
      {shown}
      {overflow && renderOverflow ? renderOverflow(all.slice(shown.length), overflow) : overflow}
    </div>
  );
}

Avatar.Group = AvatarGroup;
