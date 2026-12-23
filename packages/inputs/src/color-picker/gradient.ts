// Linear gradient values of the ColorPicker's gradient mode. Pure, no DOM.
import { rgbColor, tryParseColor } from './color.js';
import { namedColor } from './named-colors.js';

/** A color stop: a color string and its position in percent. */
export interface GradientStop {
  readonly color: string;
  readonly percent: number;
}

/** A linear gradient: the CSS angle in degrees and its color stops. */
export interface Gradient {
  readonly angle: number;
  /** The direction as written when it is a `to` keyword (`to top right`): kept until `angle` changes, as a corner's angle depends on the shape of the painted box. */
  readonly side?: string | undefined;
  readonly stops: readonly GradientStop[];
}

/** Angles of the `to` keywords; a corner as in a square box. */
const SIDES: Readonly<Record<string, number>> = {
  top: 0,
  'top right': 45,
  'right top': 45,
  right: 90,
  'bottom right': 135,
  'right bottom': 135,
  bottom: 180,
  'bottom left': 225,
  'left bottom': 225,
  left: 270,
  'top left': 315,
  'left top': 315,
};
const DEGREES: Readonly<Record<string, number>> = { deg: 1, turn: 360, rad: 180 / Math.PI };
const NUMBER = '[-+]?(?:\\d+\\.?\\d*|\\.\\d+)';
const ANGLE = new RegExp(`^(${NUMBER})(deg|turn|rad)$`, 'i');
const STOP = new RegExp(`^(.*?)(?:\\s+(${NUMBER})%)?(?:\\s+(${NUMBER})%)?$`, 's');

/** The angle of a `to` keyword, or undefined for other text. */
const sideAngle = (text: string): number | undefined => {
  const side = /^to\s+([a-z\s]+)$/i.exec(text)?.[1];
  return side === undefined ? undefined : SIDES[side.toLowerCase().replace(/\s+/g, ' ')];
};

/** Splits at the commas that are not inside parentheses. */
function splitArguments(body: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let from = 0;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (c === '(') depth++;
    else if (c === ')') depth--;
    else if (c === ',' && depth === 0) {
      parts.push(body.slice(from, i).trim());
      from = i + 1;
    }
  }
  parts.push(body.slice(from).trim());
  return parts;
}

/** Parses a `linear-gradient()` string, or returns null when it is not one. */
export function parseGradient(text: string | null | undefined): Gradient | null {
  const body = /^\s*linear-gradient\(([\s\S]*)\)\s*;?\s*$/i.exec(text ?? '')?.[1];
  if (body === undefined) return null;
  const parts = splitArguments(body);
  let angle = 180;
  const first = parts[0] ?? '';
  const turned = ANGLE.exec(first);
  const given = turned ? Number((Number(turned[1]) * DEGREES[turned[2]!.toLowerCase()]!).toFixed(4)) : sideAngle(first);
  if (given !== undefined) {
    angle = given;
    parts.shift();
  }
  if (parts.length < 2) return null;

  const colors: string[] = [];
  const positions: (number | undefined)[] = [];
  for (const part of parts) {
    const match = STOP.exec(part);
    const text = match?.[1]?.trim() ?? '';
    const color = tryParseColor(text) ? text : namedColor(text);
    if (!color) return null;
    colors.push(color);
    positions.push(match?.[2] === undefined ? undefined : Number(match[2]));
    // `red 10% 30%` is two stops of one color.
    if (match?.[3] !== undefined) {
      colors.push(color);
      positions.push(Number(match[3]));
    }
  }

  // CSS fix-up: the ends default to 0 and 100, a position never precedes an
  // earlier one, and each run without positions is spread evenly.
  positions[0] ??= 0;
  positions[positions.length - 1] ??= 100;
  let previous = positions[0] ?? 0;
  let index = 0;
  for (let i = 1; i < positions.length; i++) {
    const position = positions[i];
    if (position === undefined) continue;
    const next = Math.max(position, previous);
    const gap = i - index;
    for (let k = 1; k < gap; k++) positions[index + k] = previous + ((next - previous) * k) / gap;
    positions[i] = next;
    previous = next;
    index = i;
  }
  const stops = colors.map((color, i) => ({ color, percent: positions[i] ?? 0 }));
  return given !== undefined && !turned ? { angle, side: first, stops } : { angle, stops };
}

/** The gradient as CSS: its `side` unless `angle` was changed, stops ordered by position, percentages rounded to integers. */
export function formatGradient(g: Gradient): string {
  const stops = [...g.stops].sort((a, b) => a.percent - b.percent).map((s) => `${s.color} ${Math.round(s.percent)}%`);
  const direction = g.side !== undefined && sideAngle(g.side) === g.angle ? g.side : `${g.angle}deg`;
  return `linear-gradient(${direction}, ${stops.join(', ')})`;
}

/** A stop's color for a style: CSS has no `hsb()`. */
export const cssColor = (color: string): string => tryParseColor(color)?.toString('rgb') ?? color;

/** The gradient as a CSS background. */
export const cssGradient = (g: Gradient): string => formatGradient({ ...g, stops: g.stops.map((s) => ({ ...s, color: cssColor(s.color) })) });

/** The color at `percent` as `#rrggbbaa`, interpolated between the two surrounding stops. */
export function colorAt(stops: readonly GradientStop[], percent: number): string {
  const sorted = [...stops].sort((a, b) => a.percent - b.percent);
  const after = sorted.findIndex((s) => s.percent >= percent);
  const high = sorted[after < 0 ? sorted.length - 1 : after];
  const low = sorted[after < 0 ? sorted.length - 1 : Math.max(0, after - 1)];
  const from = tryParseColor(low?.color ?? '')?.toRgb();
  const to = tryParseColor(high?.color ?? '')?.toRgb();
  if (!low || !high || !from || !to) return '#000000ff';
  const span = high.percent - low.percent;
  const t = span > 0 ? Math.min(1, Math.max(0, (percent - low.percent) / span)) : 1;
  const mix = (a: number, b: number): number => a + (b - a) * t;
  return rgbColor(mix(from.r, to.r), mix(from.g, to.g), mix(from.b, to.b), mix(from.a, to.a)).toString('hexa');
}
