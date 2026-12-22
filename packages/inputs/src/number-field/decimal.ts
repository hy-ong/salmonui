// Exact decimal arithmetic for NumberField `stringMode`: a value is a
// BigInt of its digits and the number of them after the point.

interface Decimal {
  readonly digits: bigint;
  readonly scale: number;
}

const PLAIN = /^([+-]?)(\d*)\.?(\d*)(?:e([+-]?\d+))?$/i;

function read(text: string): Decimal | null {
  const match = PLAIN.exec(text.trim());
  if (!match || (match[2] === '' && match[3] === '')) return null;
  const [, sign, whole = '', fraction = '', exponent = '0'] = match;
  const e = Number(exponent);
  // Keeps the zeros an exponent writes out within reason.
  if (Math.abs(e) > 1000) return null;
  const digits = BigInt(`${whole}${fraction}`) * (sign === '-' ? -1n : 1n);
  const scale = fraction.length - e;
  return scale < 0 ? { digits: digits * 10n ** BigInt(-scale), scale: 0 } : { digits, scale };
}

function write({ digits, scale }: Decimal): string {
  const text = (digits < 0n ? -digits : digits).toString().padStart(scale + 1, '0');
  const fraction = text.slice(text.length - scale).replace(/0+$/, '');
  const whole = scale === 0 ? text : text.slice(0, -scale);
  return `${digits < 0n ? '-' : ''}${whole}${scale > 0 && fraction ? `.${fraction}` : ''}`;
}

const zero: Decimal = { digits: 0n, scale: 0 };
const align = (d: Decimal, scale: number): bigint => d.digits * 10n ** BigInt(scale - d.scale);

/** The plain form of a decimal text or number (`'1.50'`, `1e-7`), or `null` when it is not one. */
export function toDecimal(value: string | number): string | null {
  const d = read(String(value));
  return d && write(d);
}

/** Fraction digits of a plain decimal. */
export const fractionDigits = (value: string): number => {
  const dot = value.indexOf('.');
  return dot < 0 ? 0 : value.length - dot - 1;
};

/** `value + step * count`. */
export function addSteps(value: string, step: string, count: number): string {
  const a = read(value) ?? zero;
  const b = read(step) ?? zero;
  const scale = Math.max(a.scale, b.scale);
  return write({ digits: align(a, scale) + align(b, scale) * BigInt(count), scale });
}

/** Negative, zero or positive as `a` is below, equal to or above `b`. */
export function compareDecimals(a: string, b: string): number {
  const x = read(a) ?? zero;
  const y = read(b) ?? zero;
  const scale = Math.max(x.scale, y.scale);
  const difference = align(x, scale) - align(y, scale);
  return difference < 0n ? -1 : difference > 0n ? 1 : 0;
}

/** Rounds half away from zero to `digits` fraction digits. */
export function roundDecimal(value: string, digits: number): string {
  const d = read(value) ?? zero;
  if (d.scale <= digits) return value;
  const unit = 10n ** BigInt(d.scale - digits);
  const half = unit / 2n;
  return write({ digits: (d.digits + (d.digits < 0n ? -half : half)) / unit, scale: digits });
}

/** Moves the decimal point: `shiftDecimal('0.125', 2)` is `'12.5'`. */
export function shiftDecimal(value: string, places: number): string {
  const d = read(value) ?? zero;
  const scale = d.scale - places;
  return write(scale < 0 ? { digits: d.digits * 10n ** BigInt(-scale), scale: 0 } : { digits: d.digits, scale });
}
