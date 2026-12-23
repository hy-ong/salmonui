// Skeleton. Server-safe: no hooks, no client
// code. The wave is the Data Grid skeleton-row shimmer (one keyframes
// definition, styles/shimmer.css); skeletons are always `aria-hidden`
// because the busy state belongs to the loading container.
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react';
import { Sized } from '@salmonui/core/internal/sized';

export type SkeletonShape = 'text' | 'circle' | 'rect';
export type SkeletonAnimation = 'wave' | 'pulse' | false;
/** Control heights: the `--salmon-control-height-*` tokens. */
export type SkeletonSize = 'sm' | 'md' | 'lg';

export interface SkeletonAvatarOptions {
  /** `'circle'` (default) or `'square'`. */
  shape?: 'circle' | 'square';
  /** `'sm'`, `'md'` (default), `'lg'` or a side length in pixels. */
  size?: SkeletonSize | number;
}

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'title'> {
  /** `'text'` (default, a line of text height), `'circle'` or `'rect'`. */
  shape?: SkeletonShape;
  /** Text lines (`shape="text"`); the last of several lines is shorter. */
  lines?: number;
  /**
   * Inline size: a number of pixels or any CSS length. With several text
   * lines, an array sets the width of each line.
   */
  width?: number | string | readonly (number | string)[];
  /** Block size: a number of pixels or any CSS length. */
  height?: number | string;
  /**
   * `'wave'` (default, the transform-only shimmer shared with the Data Grid
   * skeleton rows), `'pulse'` (opacity) or `false` (static). Every animation
   * stops under `prefers-reduced-motion`.
   */
  animation?: SkeletonAnimation;
  /**
   * An avatar before the title and paragraph. Setting any of `avatar`,
   * `title` or `paragraph` renders that composed layout, where `title` and
   * `paragraph` default to `true` and `avatar` to `false`.
   */
  avatar?: boolean | SkeletonAvatarOptions;
  /** The title bar of the composed layout. */
  title?: boolean | { width?: number | string };
  /**
   * The text rows of the composed layout. A single `width` applies to the
   * last row; an array sets each row.
   */
  paragraph?: boolean | { rows?: number; width?: number | string | readonly (number | string)[] };
  /** Fully rounded title and text bars. */
  round?: boolean;
  /**
   * Shows the placeholder (default `true`). With `children`,
   * `loading={false}` renders only the children and `loading` sizes the
   * placeholder from them while they are hidden and `inert`. The composed
   * layout does not render them while loading.
   */
  loading?: boolean;
  /** Content the placeholder stands in for. */
  children?: ReactNode;
  /** The root `<span>`. */
  ref?: Ref<HTMLSpanElement>;
}

/** A placeholder shape, or an avatar, title and paragraph layout, shown while content loads. */
export function Skeleton({ shape = 'text', lines = 1, width, height, animation = 'wave', avatar, title, paragraph, round, loading = true, children, className, style, ref, ...rest }: SkeletonProps): ReactNode {
  const composed = avatar !== undefined || title !== undefined || paragraph !== undefined;
  const content = !composed && children != null && children !== false;
  if (!loading) return children ?? null;
  const count = !composed && shape === 'text' && !content && lines > 1 ? lines : 0;
  const widths = typeof width === 'object' ? width : undefined;
  return (
    <span
      {...rest}
      ref={ref}
      className={className ? `salmon-skeleton ${className}` : 'salmon-skeleton'}
      style={{ inlineSize: typeof width === 'object' ? undefined : width, blockSize: height, ...style }}
      data-shape={composed ? undefined : shape}
      data-animation={animation || 'none'}
      data-lines={count || undefined}
      data-content={content ? '' : undefined}
      data-composed={composed ? '' : undefined}
      data-round={round ? '' : undefined}
      aria-hidden
    >
      {composed ? (
        layout(avatar ?? false, title ?? true, paragraph ?? true, animation)
      ) : content ? (
        <span className="salmon-skeleton__content" inert>
          {children}
        </span>
      ) : (
        Array.from({ length: count }, (_, i) => <span key={i} className="salmon-skeleton__line" style={widths && { inlineSize: widths[i] }} />)
      )}
    </span>
  );
}

// The composed layout: its default row count and widths.
function layout(avatar: NonNullable<SkeletonProps['avatar']>, title: NonNullable<SkeletonProps['title']>, paragraph: NonNullable<SkeletonProps['paragraph']>, animation: SkeletonAnimation) {
  const options: Exclude<typeof paragraph, boolean> = typeof paragraph === 'object' ? paragraph : {};
  const rows = paragraph ? (options.rows ?? (!avatar && title ? 3 : 2)) : 0;
  const rowWidth = options.width ?? (!avatar || !title ? '61%' : undefined);
  const titleWidth = (typeof title === 'object' ? title.width : undefined) ?? (paragraph ? (avatar ? '50%' : '38%') : '100%');
  return (
    <>
      {/* A pulsing root already fades the avatar with everything else. */}
      {avatar ? <SkeletonAvatar {...(typeof avatar === 'object' ? avatar : null)} animation={animation === 'wave' ? 'wave' : false} /> : null}
      <span className="salmon-skeleton__body">
        {title ? <span className="salmon-skeleton__line" style={{ inlineSize: titleWidth }} /> : null}
        {rows > 0 ? (
          <span className="salmon-skeleton__paragraph">
            {Array.from({ length: rows }, (_, i) => (
              <span key={i} className="salmon-skeleton__line" style={{ inlineSize: typeof rowWidth === 'object' ? rowWidth[i] : i === rows - 1 ? rowWidth : undefined }} />
            ))}
          </span>
        ) : null}
      </span>
    </>
  );
}

/** Props shared by the single-block placeholders. */
interface SkeletonBlockProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'title'> {
  /** `'wave'` (default), `'pulse'` or `false`. */
  animation?: SkeletonAnimation;
  /** The root `<span>`. */
  ref?: Ref<HTMLSpanElement>;
}

export interface SkeletonAvatarProps extends SkeletonBlockProps, SkeletonAvatarOptions {}

export interface SkeletonButtonProps extends SkeletonBlockProps {
  /** `'sm'`, `'md'` (default) or `'lg'`. */
  size?: SkeletonSize;
  /** `'default'`, `'circle'` or `'round'`. */
  shape?: 'default' | 'circle' | 'round';
  /** Takes the full inline size of the parent. */
  fullWidth?: boolean;
}

export interface SkeletonInputProps extends SkeletonBlockProps {
  /** `'sm'`, `'md'` (default) or `'lg'`. */
  size?: SkeletonSize;
  /** Takes the full inline size of the parent. */
  fullWidth?: boolean;
}

export interface SkeletonImageProps extends SkeletonBlockProps {}

export interface SkeletonNodeProps extends SkeletonBlockProps {
  /** Content centered in the block, for example an icon. */
  children?: ReactNode;
  /** Inline size: a number of pixels or any CSS length. */
  width?: number | string;
  /** Block size: a number of pixels or any CSS length. */
  height?: number | string;
}

type BlockHooks = { children?: ReactNode; 'data-shape'?: string; 'data-size'?: SkeletonSize | null | undefined; 'data-full-width'?: '' | undefined };

function block(part: string, { animation = 'wave', className, ...rest }: SkeletonBlockProps & BlockHooks) {
  const own = { ...rest, className: className ? `salmon-skeleton ${className}` : 'salmon-skeleton', 'data-part': part, 'data-animation': animation || 'none', 'aria-hidden': true };
  return 'data-size' in own ? <Sized as="span" fallback="md" {...own} data-size={own['data-size']} /> : <span {...own} />;
}

/** An avatar placeholder. */
export function SkeletonAvatar({ shape = 'circle', size, style, ...rest }: SkeletonAvatarProps): ReactNode {
  const custom = typeof size === 'number';
  return block('avatar', {
    ...rest,
    style: custom ? ({ '--salmon-skeleton-size': `${size}px`, ...style } as CSSProperties) : (style ?? {}),
    'data-shape': shape,
    'data-size': custom ? null : size,
  });
}

/** A button placeholder. */
export function SkeletonButton({ size, shape = 'default', fullWidth, ...rest }: SkeletonButtonProps): ReactNode {
  return block('button', { ...rest, 'data-shape': shape, 'data-size': size, 'data-full-width': fullWidth ? '' : undefined });
}

/** A form control placeholder. */
export function SkeletonInput({ size, fullWidth, ...rest }: SkeletonInputProps): ReactNode {
  return block('input', { ...rest, 'data-size': size, 'data-full-width': fullWidth ? '' : undefined });
}

/** An image placeholder with a picture outline. */
export function SkeletonImage(props: SkeletonImageProps): ReactNode {
  return block('image', {
    ...props,
    children: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 5h18v14H3zM3 17l5-5 4 4 3-3 6 6" />
        <circle cx="15.5" cy="9.5" r="1.5" />
      </svg>
    ),
  });
}

/** A block placeholder around custom content. */
export function SkeletonNode({ width, height, style, ...rest }: SkeletonNodeProps): ReactNode {
  return block('node', { ...rest, style: { inlineSize: width, blockSize: height, ...style } });
}
