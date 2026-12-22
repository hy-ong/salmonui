// Geometry of the image preview. Pure: no React, no DOM. Offsets are CSS
// pixels from the center of the stage, `scale` 1 is the size that fits the
// stage, and `rotate` is a multiple of 90 degrees. Flips apply after the
// rotation, so "flip horizontal" always mirrors what is on the screen.

export interface ImageTransform {
  /** Offset from the center of the stage, in px (physical axes). */
  readonly x: number;
  readonly y: number;
  readonly scale: number;
  /** Degrees, clockwise before the flips. */
  readonly rotate: number;
  readonly flipX: boolean;
  readonly flipY: boolean;
}

export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface Size {
  readonly width: number;
  readonly height: number;
}

export const clamp = (n: number, min: number, max: number): number => Math.min(Math.max(n, min), max);

/** The transform a preview opens with: fitted to the stage, within the scale limits. */
export const initialTransform = (min: number, max: number): ImageTransform => ({ x: 0, y: 0, scale: clamp(1, min, max), rotate: 0, flipX: false, flipY: false });

/** How far the image may move from the center on each axis: 0 where it fits the stage. */
export function panLimit(t: ImageTransform, image: Size, stage: Size): Point {
  const turned = t.rotate % 180 !== 0;
  return {
    x: Math.max(0, ((turned ? image.height : image.width) * t.scale - stage.width) / 2),
    y: Math.max(0, ((turned ? image.width : image.height) * t.scale - stage.height) / 2),
  };
}

/** `t` moved back so that no edge of a larger image comes inside the stage, and a smaller one is centered. */
export function clampPan(t: ImageTransform, image: Size, stage: Size): ImageTransform {
  const limit = panLimit(t, image, stage);
  const x = clamp(t.x, -limit.x, limit.x);
  const y = clamp(t.y, -limit.y, limit.y);
  return x === t.x && y === t.y ? t : { ...t, x, y };
}

/** `t` at `scale`, keeping the image point under `at` (from the stage center) in place. */
export function zoomAt(t: ImageTransform, scale: number, at: Point): ImageTransform {
  if (scale === t.scale) return t;
  const ratio = scale / t.scale;
  return { ...t, scale, x: at.x - (at.x - t.x) * ratio, y: at.y - (at.y - t.y) * ratio };
}

/** A quarter turn as seen on the screen: a mirrored image turns the other way in its own axes. */
export const turn = (t: ImageTransform, clockwise: boolean): ImageTransform => ({ ...t, rotate: t.rotate + (clockwise === (t.flipX === t.flipY) ? 90 : -90) });

export const cssTransform = (t: ImageTransform): string => `translate(${t.x}px, ${t.y}px) scale(${t.flipX ? -t.scale : t.scale}, ${t.flipY ? -t.scale : t.scale}) rotate(${t.rotate}deg)`;
