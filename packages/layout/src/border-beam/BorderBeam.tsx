// BorderBeam: decorative light running along a container's border. CSS does
// the animation (offset-path and a border mask); no hooks or context, so it
// renders in React Server Components.

import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode } from 'react';

const cx = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

/** One gradient stop; `percent` is 0 to 100. */
export interface BorderBeamStop {
  readonly color: string;
  readonly percent: number;
}

/** A CSS color, or gradient stops. */
export type BorderBeamColor = string | readonly BorderBeamStop[];

/** Settings of one beam; omitted ones inherit the BorderBeam props. */
export interface BorderBeamItem {
  readonly color?: BorderBeamColor | undefined;
  /** Numbers are pixels. */
  readonly lineWidth?: number | string | undefined;
  /** Numbers are pixels. */
  readonly outset?: number | string | undefined;
  /** Numbers are pixels. */
  readonly size?: number | string | undefined;
}

export interface BorderBeamProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  /** The decorated content. Without it the beam covers the closest positioned ancestor. */
  readonly children?: ReactNode;
  /** Default: the primary color, fading out. */
  readonly color?: BorderBeamColor | undefined;
  /** Number of evenly spaced beams; default 1. */
  readonly count?: number | undefined;
  /** Seconds per loop; default 6. */
  readonly duration?: number | undefined;
  /** One entry per beam; wins over `count`. */
  readonly items?: readonly BorderBeamItem[] | undefined;
  /** Default 1. Numbers are pixels. */
  readonly lineWidth?: number | string | undefined;
  /** How far the beam sits outside the edge; default 0. Numbers are pixels. */
  readonly outset?: number | string | undefined;
  /** Length of the light; default 100. Numbers are pixels. */
  readonly size?: number | string | undefined;
  /** Theme radius of the root; default `'lg'` with children, `'inherit'` without. */
  readonly radius?: 'sm' | 'md' | 'lg' | 'full' | 'inherit' | undefined;
}

const length = (value: number | string): string => (typeof value === 'number' ? `${value}px` : value);

// Stops fill the first 70% of the light; the rest fades out as the tail.
function gradient(color: BorderBeamColor | undefined): string {
  let stops = 'var(--salmon-color-primary)';
  if (typeof color === 'string') stops = color;
  else if (color && color.length > 0) {
    stops = color.map((stop) => `${stop.color} ${Math.round(Math.min(100, Math.max(0, stop.percent)) * 70) / 100}%`).join(', ');
  }
  return `linear-gradient(to left, ${stops}, transparent)`;
}

/** BorderBeam (`.salmon-border-beam`, `data-radius`, `data-overlay`). */
export function BorderBeam(props: BorderBeamProps): ReactElement {
  const { children, color, count = 1, duration = 6, items, lineWidth = 1, outset = 0, size = 100, radius, className, ...rest } = props;
  const beams: readonly BorderBeamItem[] = items ?? Array.from({ length: Number.isFinite(count) ? Math.max(1, Math.floor(count)) : 1 }, () => ({}));
  const layers = beams.map((beam, index) => {
    const style = {
      '--salmon-border-beam-width': length(beam.lineWidth ?? lineWidth),
      '--salmon-border-beam-outset': length(beam.outset ?? outset),
      '--salmon-border-beam-size': length(beam.size ?? size),
      '--salmon-border-beam-duration': `${duration}s`,
      '--salmon-border-beam-delay': `${(-index * duration) / beams.length}s`,
      '--salmon-border-beam-gradient': gradient(beam.color ?? color),
    } as CSSProperties;
    return (
      <span key={index} className="salmon-border-beam-layer" aria-hidden="true" style={style}>
        <span className="salmon-border-beam-light" />
      </span>
    );
  });
  if (children === undefined || children === null) {
    return (
      <div {...rest} className={cx('salmon-border-beam', className)} data-overlay="" data-radius={radius} aria-hidden="true">
        {layers}
      </div>
    );
  }
  return (
    <div {...rest} className={cx('salmon-border-beam', className)} data-radius={radius ?? 'lg'}>
      {children}
      {layers}
    </div>
  );
}
