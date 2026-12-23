// Progress and Meter. Renders in Server
// Components: no hooks; the size of `ConfigProvider` is read by client islands (`Sized`, and for the
// round shapes round.tsx). Values are inline custom properties
// (`--salmon-progress-value`, `--salmon-progress-buffer`), so server and
// client markup match, a value change is one style write, and the CSS does
// the drawing: a scaled bar for `linear`, one inline SVG with
// `stroke-dasharray` circles for the round shapes. A gradient or per-segment
// colors on a round shape are a run of short arcs, one color each, so no SVG
// gradient id is needed (an id would need a hook).
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react';
import { Sized } from '@salmonui/core/internal/sized';
import { formatPercent } from '../internal/format.js';
import { RoundCircle, RoundRoot } from './round.js';
import { COMPACT, ringOf, SIZES } from './sizes.js';

/** Color role: the neutral scale plus the five theme seeds. */
export type ProgressTone = 'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'danger';
export type ProgressShape = 'linear' | 'circular' | 'semicircle' | 'dashboard';
export type ProgressSize = 'sm' | 'md' | 'lg';
/** `'success'` and `'exception'` set the color and the icon; `'active'` moves a sheen along a linear bar. */
export type ProgressStatus = 'normal' | 'active' | 'success' | 'exception';
/** End of the bar or stroke. */
export type ProgressLineCap = 'round' | 'butt' | 'square';
/** Side of a `dashboard` ring that stays open; `start` and `end` follow `dir`. */
export type ProgressGapPlacement = 'top' | 'bottom' | 'start' | 'end';
/** Color stops along the filled part: `{ from, to }`, or percentages such as `{ '0%': 'red', '60%': 'orange', '100%': 'green' }`. */
export type ProgressGradient = { readonly from: string; readonly to: string } | { readonly [stop: `${number}%`]: string };

/** What `label` and `valueLabel` functions receive. */
export interface ProgressValueContext {
  /** The clamped value, `null` when indeterminate. */
  readonly value: number | null;
  /** The value as a percentage of `min`..`max` (0–100), `null` when indeterminate. */
  readonly percent: number | null;
  /** The default text: the locale percent (`"42%"`), empty when indeterminate. */
  readonly valueText: string;
  /** The `success` part as a percentage, `null` without one. */
  readonly successPercent: number | null;
}

/** An accessible name is required: `aria-label` or `aria-labelledby`. */
export type ProgressAccessibleName = { 'aria-label': string; 'aria-labelledby'?: string } | { 'aria-label'?: string; 'aria-labelledby': string };

interface ProgressBaseProps extends Omit<HTMLAttributes<HTMLDivElement>, 'aria-label' | 'aria-labelledby' | 'children' | 'color'> {
  /** Lower bound (default 0). */
  min?: number;
  /** Upper bound (default 100). */
  max?: number;
  /** `'linear'` (default), `'circular'`, `'semicircle'` or `'dashboard'` (a ring with a gap). */
  shape?: ProgressShape;
  /**
   * A tone, or a function of the value for range colors.
   * Default `'primary'`.
   */
  tone?: ProgressTone | ((value: number | null) => ProgressTone);
  /**
   * Any CSS color, a gradient along the filled part, or one color per segment
   * (with `segments`; the last one repeats). Wins over the color of `tone`.
   */
  color?: string | ProgressGradient | readonly string[];
  /** CSS color of the unfilled track. */
  trackColor?: string;
  /** Default `'round'`. */
  lineCap?: ProgressLineCap;
  /** Opening of a `dashboard` ring in degrees, 0 to 295. Default 75. */
  gapAngle?: number;
  /** Default `'bottom'`. */
  gapPlacement?: ProgressGapPlacement;
  /**
   * Equal segments with a fixed gap. The drawn fill is rounded to whole
   * segments; ARIA values, the label and the status keep the exact value.
   */
  segments?: number;
  /** Gap between `segments`: pixels for `linear` (default 3), degrees for the round shapes (default 4, `semicircle` 3). */
  segmentGap?: number;
  /** Rounds the filled segment count, for example `Math.floor`. Default `Math.round`. */
  segmentRounding?: (step: number) => number;
  /**
   * Diameter of the round shapes, or the bar thickness of
   * `linear`: `'sm'`, `'md'` (default), `'lg'` or a number of pixels for the
   * diameter.
   */
  size?: ProgressSize | number;
  /** Stroke or bar thickness in pixels, shared by track, value and buffer. */
  thickness?: number;
  /**
   * Visible value label: `true` shows `valueText` (a `Progress` with the
   * status `'success'` or `'exception'` shows its icon), `false` nothing, a
   * node is shown as is, a function receives the value context. Centered
   * inside the round shapes; at 32 px and below it is a tooltip instead.
   * Default `true` for `Progress`, `false` for `Meter`.
   */
  label?: boolean | ReactNode | ((context: ProgressValueContext) => ReactNode);
  /** Label of a linear bar: after the bar (`'outside'`, default) or on its filled part (`'inside'`). */
  labelPlacement?: 'outside' | 'inside';
  /** Side of the label; an outside `'center'` label sits below the bar. Default `'end'`. */
  labelAlign?: 'start' | 'center' | 'end';
  /** `aria-valuetext`: a string, or a function of the value context. Default the locale percent. */
  valueLabel?: string | ((context: ProgressValueContext) => string);
  /** BCP 47 locale of the default percent text. Default `'en-US'`. */
  locale?: string;
  /** The root element. */
  ref?: Ref<HTMLDivElement>;
}

export type ProgressProps = ProgressBaseProps &
  ProgressAccessibleName & {
    /** The current value; `null` is indeterminate. */
    value: number | null;
    /** Secondary (buffered) value, same scale as `value`. */
    buffer?: number;
    /** Stripes on a `linear` bar. */
    striped?: boolean;
    /**
     * Default: `'success'` once `value` (or the `success` part) reaches
     * `max`, unless `tone` or `color` is set; else `'normal'`.
     */
    status?: ProgressStatus;
    /** A completed part drawn over the value in the success color, same scale as `value`. */
    success?: number | { readonly value: number; readonly color?: string };
  };

export type MeterProps = ProgressBaseProps &
  ProgressAccessibleName & {
    /** The measured value (`role="meter"`). */
    value: number;
  };

/** Arcs a gradient is drawn with on a round shape. */
const ARCS = 24;
// 16x16 stroke glyphs: a check and a cross.
const GLYPH = { success: 'M4 8.5l2.5 2.5L12 5', exception: 'M5 5l6 6m0-6-6 6' };

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Gradient stops as `[position 0..1, color]`, in order. */
function stopsOf(gradient: ProgressGradient): [number, string][] {
  return Object.entries(gradient)
    .map(([at, color]): [number, string] => [at === 'from' ? 0 : at === 'to' ? 1 : parseFloat(at) / 100, color as string])
    .sort((a, b) => a[0] - b[0]);
}

/** The gradient's color at `t` (0..1). */
function colorAt(stops: readonly [number, string][], t: number): string | undefined {
  const next = stops.findIndex(([at]) => at >= t);
  const to = stops[next < 0 ? stops.length - 1 : next];
  const from = next > 0 ? stops[next - 1] : to;
  if (!from || !to || from === to) return to?.[1];
  return `color-mix(in srgb, ${to[1]} ${Math.round(((t - from[0]) / (to[0] - from[0])) * 100)}%, ${from[1]})`;
}

function render(role: 'progressbar' | 'meter', props: ProgressProps) {
  const {
    value: raw,
    min = 0,
    max = 100,
    buffer,
    striped,
    success,
    shape = 'linear',
    tone,
    color,
    trackColor,
    lineCap,
    gapAngle = 75,
    gapPlacement = 'bottom',
    segments,
    segmentGap,
    segmentRounding = Math.round,
    size: ownSize,
    thickness,
    label = role === 'progressbar',
    labelPlacement,
    labelAlign,
    valueLabel,
    locale,
    className,
    style,
    ref,
    ...rest
  } = props;
  const { status: ownStatus, ...dom } = rest;
  const share = (v: number) => (max > min ? (clamp(v, min, max) - min) / (max - min) : 0);
  const value = raw == null ? null : clamp(raw, min, max);
  const fraction = value == null ? null : share(value);
  const done = success == null ? null : share(typeof success === 'object' ? success.value : success);
  const status = ownStatus ?? (role === 'progressbar' && tone === undefined && color === undefined && (done ?? fraction) === 1 ? 'success' : 'normal');
  const text = fraction == null ? '' : formatPercent(fraction, locale);
  const ctx: ProgressValueContext = { value, percent: fraction == null ? null : fraction * 100, valueText: text, successPercent: done == null ? null : done * 100 };
  const valueText = typeof valueLabel === 'function' ? valueLabel(ctx) : (valueLabel ?? (text || undefined));
  const icon = status === 'success' || status === 'exception' ? GLYPH[status] : undefined;
  const shown =
    label !== true ? (
      typeof label === 'function' ? label(ctx) : label === false ? null : label
    ) : icon ? (
      <svg className="salmon-progress-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d={icon} />
      </svg>
    ) : (
      text
    );
  // What is drawn: with `segments`, whole segments only.
  const whole = (v: number | null) => (v == null || !segments ? v : segmentRounding(v * segments) / segments);
  const filled = whole(fraction);
  const completed = whole(done);
  const buffered = whole(buffer == null ? null : share(buffer));
  const linear = shape === 'linear';
  // Without its own size a round shape has the provider's: a stroke in pixels is then sized by
  // `RoundCircle`; the default stroke is the same part of every diameter.
  const diameter = typeof ownSize === 'number' ? ownSize : SIZES[ownSize ?? 'md'];
  const ring = ringOf(diameter, thickness);
  // Every visible arc is 100 path units long, whatever part of the circle it covers.
  const gap = clamp(gapAngle, 0, 295);
  const pathLength = shape === 'semicircle' ? 200 : shape === 'dashboard' ? 36000 / (360 - gap) : 100;
  const colors = Array.isArray(color) && color.length && segments ? (color as readonly string[]) : undefined;
  const stops = color && typeof color === 'object' && !Array.isArray(color) ? stopsOf(color as ProgressGradient) : undefined;
  const plain = typeof color === 'string' ? color : Array.isArray(color) ? (color as readonly string[])[0] : stops?.[0]?.[1];
  const segmentColor = (i: number) => colors?.[Math.min(i, colors.length - 1)];
  // Linear fills: the gradient spans the filled part, segment colors the whole track.
  const image = !linear
    ? undefined
    : stops
      ? `linear-gradient(90deg, ${stops.map(([at, c]) => `${c} ${at * 100}%`).join(', ')})`
      : colors && segments
        ? `linear-gradient(90deg, ${Array.from({ length: segments }, (_, i) => `${segmentColor(i)} ${(i / segments) * 100}% ${((i + 1) / segments) * 100}%`).join(', ')})`
        : undefined;
  const vars = {
    ...style,
    '--salmon-progress-value': filled ?? undefined,
    '--salmon-progress-buffer': buffered ?? undefined,
    '--salmon-progress-success': completed ?? undefined,
    '--salmon-progress-segments': segments,
    '--salmon-progress-segment-gap': segmentGap == null ? undefined : `${segmentGap}${linear ? 'px' : 'deg'}`,
    '--salmon-progress-size': typeof ownSize === 'number' ? `${ownSize}px` : undefined,
    '--salmon-progress-thickness': thickness == null ? undefined : `${thickness}px`,
    '--salmon-progress-c': plain,
    '--salmon-progress-rail': trackColor,
    '--salmon-progress-gap': shape === 'dashboard' ? `${gap}deg` : undefined,
  } as CSSProperties;
  // The round line cap draws a dot on an empty arc: no cap at 0.
  const circle = (part: string, filled?: number | null, own?: CSSProperties, key?: number) => {
    const shared = { className: `salmon-progress-${part}`, style: filled === 0 || own ? { ...own, ...(filled === 0 ? { strokeLinecap: 'butt' as const } : null) } : undefined, cx: '50', cy: '50', pathLength };
    return ownSize === undefined && thickness !== undefined ? <RoundCircle key={key} {...shared} thickness={thickness} /> : <circle key={key} {...shared} {...ring} />;
  };
  // One arc from `start` to `end` (0..1 of the visible arc) in one color.
  const arc = (key: number, start: number, end: number, strokeColor: string | undefined, cap: boolean) =>
    circle('bar', undefined, { stroke: strokeColor, strokeDasharray: `${(end - start) * 100} 999`, strokeDashoffset: -start * 100, ...(cap ? null : { strokeLinecap: 'butt' as const }) }, key);
  const bars = (): ReactNode => {
    if (filled && colors && segments)
      return Array.from({ length: Math.round(filled * segments) }, (_, i) => arc(i, i / segments, (i + 1) / segments, segmentColor(i), false));
    // Overlapping by a little hides the seams; only the two ends have a cap.
    if (filled && stops)
      return Array.from({ length: ARCS }, (_, i) => arc(i, (i / ARCS) * filled, Math.min(1, (i + 1.1) / ARCS) * filled, colorAt(stops, (i + 0.5) / ARCS), i === 0 || i === ARCS - 1));
    return circle('bar', filled);
  };
  const inside = linear && labelPlacement === 'inside';
  const root = {
    ...dom,
    ref,
    role,
    'aria-valuemin': min,
    'aria-valuemax': max,
    'aria-valuenow': value ?? undefined,
    'aria-valuetext': valueText,
    className: `salmon-${role === 'meter' ? 'meter salmon-progress' : 'progress'}${className ? ` ${className}` : ''}`,
    style: vars,
    'data-shape': shape,
    'data-tone': (typeof tone === 'function' ? tone(value) : tone) ?? (status === 'success' ? 'success' : status === 'exception' ? 'danger' : 'primary'),
    'data-status': status === 'normal' ? undefined : status,
    'data-color': plain ? '' : undefined,
    'data-cap': lineCap,
    'data-gap': shape === 'dashboard' ? gapPlacement : undefined,
    'data-indeterminate': value == null ? '' : undefined,
    'data-striped': striped && linear ? '' : undefined,
    'data-segments': segments ? '' : undefined,
    'data-segment-colors': linear && colors ? '' : undefined,
    'data-label-placement': inside ? 'inside' : undefined,
    'data-label-align': linear ? labelAlign : undefined,
    // A short bar cannot hold its label: it then sits on the track, in the text color.
    'data-label-overflow': inside && (filled ?? 0) < 0.15 ? '' : undefined,
  };
  const content = (
    <>
      {linear ? (
        <div className="salmon-progress-track">
          {buffer == null ? null : <div className="salmon-progress-buffer" />}
          <div className="salmon-progress-bar" style={image ? ({ '--salmon-progress-image': image } as CSSProperties) : undefined} />
          {done == null ? null : <div className="salmon-progress-success" style={successStyle(success)} />}
        </div>
      ) : (
        <svg className="salmon-progress-svg" viewBox={shape === 'semicircle' ? '0 0 100 50' : '0 0 100 100'} aria-hidden="true" focusable="false">
          {circle('track')}
          {buffer == null ? null : circle('buffer', buffered)}
          {bars()}
          {done == null ? null : circle('success', completed, successStyle(success))}
        </svg>
      )}
      {shown == null || shown === '' ? null : <span className="salmon-progress-label">{shown}</span>}
    </>
  );
  if (!linear && ownSize === undefined) return <RoundRoot {...root}>{content}</RoundRoot>;
  return (
    <Sized as="div" fallback="md" {...root} data-size={typeof ownSize === 'number' ? null : ownSize} data-compact={!linear && diameter <= COMPACT ? '' : undefined}>
      {content}
    </Sized>
  );
}

const successStyle = (success: ProgressProps['success']): CSSProperties | undefined =>
  typeof success === 'object' && success.color ? ({ '--salmon-progress-success-c': success.color } as CSSProperties) : undefined;

/**
 * A progress indicator (`role="progressbar"`): linear, circular or
 * semicircle or dashboard, determinate or indeterminate (`value={null}`),
 * with a value label, statuses, colors, and an optional buffer, success part,
 * segments and stripes. Renders in Server Components.
 */
export function Progress(props: ProgressProps) {
  return render('progressbar', props);
}

/**
 * A measured value within a known range (`role="meter"`): disk usage, a
 * score, a strength. Same shapes and CSS as `Progress`, never
 * indeterminate; `tone` as a function colors ranges.
 */
export function Meter(props: MeterProps) {
  return render('meter', props as ProgressProps);
}
