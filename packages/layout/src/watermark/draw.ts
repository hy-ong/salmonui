// Draws the watermark tile on a canvas (client only).

import { spacing, tileLayout, toLines, type Pair, type WatermarkFont, type WatermarkText } from './geometry.js';

/** The `Watermark` props that decide what the layer looks like (JSON-serializable). */
export interface WatermarkOptions {
  readonly content?: string | WatermarkText | readonly (string | WatermarkText)[] | undefined;
  readonly image?: string | undefined;
  readonly width?: number | undefined;
  readonly height?: number | undefined;
  readonly rotate?: number | undefined;
  readonly gap?: number | Pair | undefined;
  readonly offset?: number | Pair | undefined;
  readonly font?: WatermarkFont | undefined;
  readonly opacity?: number | undefined;
  readonly zIndex?: number | undefined;
}

/** What the layer element resolves where it is rendered. */
export interface LayerEnvironment {
  readonly color: string;
  readonly family: string;
  readonly rootFontSize: number;
  readonly rtl: boolean;
  readonly ratio: number;
  /** The color a CSS color, variables included, has on the layer. */
  readonly resolve: (color: string) => string;
}

export interface Tile {
  readonly url: string;
  readonly width: number;
  readonly height: number;
  readonly position: Pair;
  /** Only the alpha is used: the layer paints the color, so it follows the theme. */
  readonly mask: boolean;
}

/** The tile, or null when there is nothing to draw. */
export function drawTile(doc: Document, options: WatermarkOptions, image: HTMLImageElement | null, env: LayerEnvironment): Tile | null {
  const canvas = doc.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const lines = image ? [] : toLines(options.content, options.font);
  if (!ctx || (!image && lines.length === 0)) return null;
  const fontOf = (f: WatermarkFont): string => `${f.style ?? 'normal'} ${f.weight ?? 'normal'} ${f.size ?? 16}px ${f.family ?? env.family}`;
  const lineHeight = (f: WatermarkFont): number => (f.size ?? 16) * 1.25;
  let textWidth = 0;
  let textHeight = 0;
  for (const line of lines) {
    ctx.font = fontOf(line.font);
    textWidth = Math.max(textWidth, ctx.measureText(line.text).width);
    textHeight += lineHeight(line.font);
  }
  const width = options.width ?? (image ? 120 : textWidth);
  const height = options.height ?? (image ? 64 : textHeight);
  const rotate = options.rotate ?? -22;
  const { gap, position } = spacing(options.gap, options.offset, env.rootFontSize);
  const tile = tileLayout(width, height, rotate, gap, env.rtl);
  if (!(tile.width >= 1 && tile.height >= 1)) return null;
  // Sizing the canvas resets the context, so all drawing state is set afterwards.
  canvas.width = Math.ceil(tile.width * env.ratio);
  canvas.height = Math.ceil(tile.height * env.ratio);
  ctx.scale(env.ratio, env.ratio);
  const mask = !image && lines.every((line) => line.font.color === undefined);
  for (const [x, y] of tile.marks) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((rotate * Math.PI) / 180);
    if (image) ctx.drawImage(image, -width / 2, -height / 2, width, height);
    else {
      ctx.direction = env.rtl ? 'rtl' : 'ltr';
      ctx.textBaseline = 'middle';
      let top = -textHeight / 2;
      for (const { text, font } of lines) {
        const align = font.align ?? 'center';
        ctx.font = fontOf(font);
        ctx.textAlign = align;
        if (!mask) {
          ctx.fillStyle = font.color === undefined ? env.color : env.resolve(font.color);
          ctx.globalAlpha = font.color === undefined ? (options.opacity ?? 0.15) : 1;
        }
        ctx.fillText(text, align === 'center' ? 0 : (align === 'start') === env.rtl ? width / 2 : -width / 2, top + lineHeight(font) / 2);
        top += lineHeight(font);
      }
    }
    ctx.restore();
  }
  try {
    return { url: canvas.toDataURL(), width: canvas.width / env.ratio, height: canvas.height / env.ratio, position, mask };
  } catch {
    // A cross-origin image without CORS headers taints the canvas: fall back to the text.
    return image ? drawTile(doc, options, null, env) : null;
  }
}
