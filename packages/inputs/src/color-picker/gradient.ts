// Linear gradient values of the ColorPicker's gradient mode. Pure, no DOM.
import { rgbColor, tryParseColor } from './color.js';

/** A color stop: a color string and its position in percent. */
export interface GradientStop {
  readonly color: string;
  readonly percent: number;
}

/** A linear gradient: the CSS angle in degrees and its color stops. */
export interface Gradient {
  readonly angle: number;
  readonly stops: readonly GradientStop[];
}

const SIDES: Readonly<Record<string, number>> = { top: 0, right: 90, bottom: 180, left: 270 };
const NUMBER = '[-+]?(?:\\d+\\.?\\d*|\\.\\d+)';
const ANGLE = new RegExp(`^(${NUMBER})deg$`, 'i');
const STOP = new RegExp(`^(.*?)(?:\\s+(${NUMBER})%)?$`, 's');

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
  const degrees = ANGLE.exec(first)?.[1];
  const side = /^to\s+(top|right|bottom|left)$/i.exec(first)?.[1];
  if (degrees !== undefined) angle = Number(degrees);
  else if (side !== undefined) angle = SIDES[side.toLowerCase()] ?? 180;
  if (degrees !== undefined || side !== undefined) parts.shift();
  if (parts.length < 2) return null;

  const colors: string[] = [];
  const positions: (number | undefined)[] = [];
  for (const part of parts) {
    const match = STOP.exec(part);
    const color = match?.[1]?.trim() ?? '';
    if (!tryParseColor(color)) return null;
    colors.push(color);
    positions.push(match?.[2] === undefined ? undefined : Number(match[2]));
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
  return { angle, stops: colors.map((color, i) => ({ color, percent: positions[i] ?? 0 })) };
}

/** The gradient as CSS: stops ordered by position, percentages rounded to integers. */
export function formatGradient(g: Gradient): string {
  const stops = [...g.stops].sort((a, b) => a.percent - b.percent).map((s) => `${s.color} ${Math.round(s.percent)}%`);
  return `linear-gradient(${g.angle}deg, ${stops.join(', ')})`;
}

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
