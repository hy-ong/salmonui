// Spinner. Render-safe: no hooks here, one CSS animation from the shared
// keyframes (styles/motion-spin.css); the app-wide indicator is read by the
// client island in ./Indicator.
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react';
import { Sized } from '@salmonui/core/internal/sized';
import { SpinnerIndicator } from './Indicator.js';

/** Spinner metric set; a number is the diameter in pixels. */
export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /**
   * Accessible loading text. With a label the spinner is a
   * `role="status"` region carrying the visually hidden text; without one
   * it is decorative (`aria-hidden`), and the busy state belongs to its
   * container (`aria-busy`).
   */
  label?: string;
  /**
   * Shows `label` next to the indicator (below it in an overlay) instead of
   * only to assistive technology. The text is still the status content, so
   * it is announced once. Default `false`.
   */
  showLabel?: boolean;
  /** `'sm'` (16 px), `'md'` (24 px, default), `'lg'` (32 px) or a diameter in pixels. */
  size?: SpinnerSize | number;
  /**
   * Shows the indicator (default `true`). With `children`,
   * `loading={false}` renders only the children, and `loading` keeps their
   * size while they are hidden and `inert`.
   */
  loading?: boolean;
  /** Covers the nearest positioned ancestor with a scrim and centers the indicator. */
  overlay?: boolean;
  /**
   * Replaces the built-in ring. Without it, `<ConfigProvider spinnerIndicator>`
   * from `@salmonui/core/config` sets the app-wide indicator.
   */
  indicator?: ReactNode;
  /**
   * Milliseconds before the spinner appears, so a quick load does not flash
   * it. Covered children stay visible (but already `inert`) until then.
   */
  delay?: number;
  /** Covers the viewport with a scrim and centers the indicator. */
  fullscreen?: boolean;
  /**
   * Draws the ring as a determinate arc from 0 to 100, or `'auto'` to
   * approach 95 over about 30 s. Takes precedence over `indicator`. A number
   * with a `label` makes the spinner a `progressbar`.
   */
  percent?: number | 'auto';
  /** Content the spinner covers while `loading`; the wrapper gets `aria-busy`. */
  children?: ReactNode;
  /** The root element: the spinner `<span>`, or the wrapper `<div>` when `children` are given. */
  ref?: Ref<HTMLElement>;
}

/**
 * A loading indicator. `<Spinner label="Loading orders" />` announces its
 * label; `<Spinner loading={pending}>{content}</Spinner>` covers content while
 * `loading` is true.
 */
export function Spinner({ label, showLabel, size, loading = true, overlay, indicator, delay, fullscreen, percent, children, className, style, ref, ...rest }: SpinnerProps) {
  // `own`: no children, so the spinner itself is the root and takes the DOM props.
  const own = children == null || children === false;
  const custom = typeof size === 'number' ? ({ '--salmon-spinner-size': `${size}px` } as CSSProperties) : undefined;
  const value = typeof percent === 'number' ? Math.min(100, Math.max(0, percent)) : undefined;
  const progress = label && value !== undefined;
  const delayed = delay ? ({ '--salmon-spinner-delay': `${delay}ms` } as CSSProperties) : undefined;
  const spinner = loading ? (
    <Sized
      as="span"
      fallback="md"
      {...(own ? rest : null)}
      ref={own ? ref : undefined}
      className={own && className ? `salmon-spinner ${className}` : 'salmon-spinner'}
      style={own ? { ...style, ...custom, ...delayed } : { ...custom, ...delayed }}
      data-size={typeof size === 'number' ? null : size}
      data-overlay={overlay || fullscreen || !own ? '' : undefined}
      data-fullscreen={fullscreen ? '' : undefined}
      data-delay={delayed ? '' : undefined}
      data-show-label={label && showLabel ? '' : undefined}
      role={progress ? 'progressbar' : label ? 'status' : undefined}
      aria-hidden={label ? undefined : true}
      {...(progress ? { 'aria-label': label, 'aria-valuenow': value, 'aria-valuemin': 0, 'aria-valuemax': 100 } : null)}
    >
      {percent === undefined ? (
        (indicator ?? <SpinnerIndicator />)
      ) : (
        <span className="salmon-spinner__ring" data-percent={value ?? 'auto'} style={value === undefined ? undefined : ({ '--salmon-spinner-percent': value } as CSSProperties)} />
      )}
      {label && (showLabel || !progress) ? <span className={showLabel ? 'salmon-spinner__label' : 'salmon-visually-hidden'}>{label}</span> : null}
    </Sized>
  ) : null;
  return own ? (
    spinner
  ) : (
    <div {...rest} ref={ref as Ref<HTMLDivElement>} className={className ? `salmon-spinner-container ${className}` : 'salmon-spinner-container'} style={delayed ? { ...style, ...delayed } : style} data-loading={loading ? '' : undefined} data-delay={delayed ? '' : undefined} aria-busy={loading || undefined}>
      <div className="salmon-spinner-content" inert={loading || undefined}>
        {children}
      </div>
      {spinner}
    </div>
  );
}
