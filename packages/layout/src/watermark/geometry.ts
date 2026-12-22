// Watermark math and option types: no DOM, no runtime imports.

/** Text style of a watermark. */
export interface WatermarkFont {
  /** A canvas `fillStyle` color (CSS variables are not resolved). Default `--salmon-text-primary` at `opacity`. */
  readonly color?: string | undefined;
  /** px. Default 16. */
  readonly size?: number | undefined;
  /** Default `'normal'`. */
  readonly weight?: 'normal' | 'lighter' | 'bold' | 'bolder' | number | undefined;
  /** Default `--salmon-font-sans`. */
  readonly family?: string | undefined;
  /** Default `'normal'`. */
  readonly style?: 'normal' | 'italic' | 'oblique' | undefined;
  /** Alignment of the line in the watermark. Default `'center'`. */
  readonly align?: 'start' | 'center' | 'end' | undefined;
}

/** One line of text with its own font (over the `font` prop). */
export interface WatermarkText {
  readonly text: string;
  readonly font?: WatermarkFont | undefined;
}

export type Pair = readonly [inline: number, block: number];

export interface WatermarkLine {
  readonly text: string;
  readonly font: WatermarkFont;
}

/** `content` as lines, each with its merged font; empty lines are dropped. */
export function toLines(content: string | WatermarkText | readonly (string | WatermarkText)[] | undefined, font: WatermarkFont | undefined): WatermarkLine[] {
  if (content === undefined) return [];
  return ([] as (string | WatermarkText)[])
    .concat(content as string | WatermarkText | (string | WatermarkText)[])
    .map((line) => (typeof line === 'string' ? { text: line, font: { ...font } } : { text: line.text, font: { ...font, ...line.font } }))
    .filter((line) => line.text !== '');
}

const pair = (value: number | Pair): Pair => (typeof value === 'number' ? [value, value] : value);

/**
 * `gap` and `offset` (steps of 0.25rem) in px. `position` places the repeated
 * tile: its marks sit half a gap inside their cells, and `offset` (default
 * half the gap) is where the first mark starts.
 */
export function spacing(gap: number | Pair | undefined, offset: number | Pair | undefined, rootFontSize: number): { gap: Pair; position: Pair } {
  const step = rootFontSize / 4;
  const [gx, gy] = pair(gap ?? 25);
  const [ox, oy] = offset === undefined ? [gx / 2, gy / 2] : pair(offset);
  return { gap: [gx * step, gy * step], position: [(ox - gx / 2) * step, (oy - gy / 2) * step] };
}

/**
 * The repeated tile: two by two cells (the rotated mark plus the gap) with a
 * mark in two diagonal cells, so rows are staggered. `marks` are their
 * centers; right to left they are mirrored.
 */
export function tileLayout(width: number, height: number, degrees: number, gap: Pair, rtl: boolean): { width: number; height: number; marks: readonly [Pair, Pair] } {
  const angle = (degrees * Math.PI) / 180;
  const cos = Math.abs(Math.cos(angle));
  const sin = Math.abs(Math.sin(angle));
  const cellWidth = width * cos + height * sin + gap[0];
  const cellHeight = width * sin + height * cos + gap[1];
  const first = rtl ? 1.5 : 0.5;
  return {
    width: cellWidth * 2,
    height: cellHeight * 2,
    marks: [
      [cellWidth * first, cellHeight * 0.5],
      [cellWidth * (2 - first), cellHeight * 1.5],
    ],
  };
}
