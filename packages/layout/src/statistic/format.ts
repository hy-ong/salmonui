// Pure formatting for Statistic and StatisticTimer.

export interface FormatNumberOptions {
  readonly precision?: number | undefined;
  readonly format?: Intl.NumberFormatOptions | undefined;
  readonly groupSeparator?: string | undefined;
  readonly decimalSeparator?: string | undefined;
}

const DECIMAL = /^-?\d+(\.\d+)?$/;

/**
 * Formats a number, bigint or decimal string. The value reaches Intl as a
 * decimal string, so long values keep every digit and rounding is decimal.
 * Other strings, `NaN` and `Infinity` are returned as they are.
 */
export function formatNumber(value: number | string | bigint, locale: string, options: FormatNumberOptions = {}): string {
  if (typeof value === 'number' ? !Number.isFinite(value) : typeof value === 'string' && !DECIMAL.test(value)) return String(value);
  const { precision, format, groupSeparator, decimalSeparator } = options;
  const resolved: Intl.NumberFormatOptions = { ...format };
  if (precision !== undefined) {
    resolved.minimumFractionDigits = precision;
    resolved.maximumFractionDigits = precision;
  } else if (
    // Show every decimal, unless the format has its own rule for them.
    format?.minimumFractionDigits === undefined &&
    format?.maximumFractionDigits === undefined &&
    format?.style !== 'currency' &&
    format?.style !== 'percent' &&
    format?.notation !== 'compact'
  ) {
    resolved.maximumFractionDigits = 20;
  }
  const formatter = new Intl.NumberFormat(locale, resolved);
  // Intl takes a decimal string; the lib types of `format` do not say so at every target.
  const input = String(value) as unknown as number;
  if (groupSeparator === undefined && decimalSeparator === undefined) return formatter.format(input);
  return formatter
    .formatToParts(input)
    .map((part) => (part.type === 'group' ? (groupSeparator ?? part.value) : part.type === 'decimal' ? (decimalSeparator ?? part.value) : part.value))
    .join('');
}

// Largest first: each unit present in the format takes its share of what is left.
const UNITS = [
  ['Y', 31_536_000_000],
  ['M', 2_592_000_000],
  ['D', 86_400_000],
  ['H', 3_600_000],
  ['m', 60_000],
  ['s', 1000],
  ['S', 1],
] as const;

const TOKEN = /\[([^\]]*)\]|Y+|M+|D+|H+|m+|s+|S+/g;

/** Whether the format shows milliseconds (an `S` outside `[...]`). */
export function showsMilliseconds(format: string): boolean {
  return format.replace(/\[[^\]]*\]/g, '').includes('S');
}

/**
 * Formats a duration in milliseconds. Units: `Y` (365 days), `M` (30 days),
 * `D`, `H`, `m`, `s`, `S` (milliseconds); a repeated letter sets the zero
 * padding, and `[...]` is literal text. Only the units in `format` are taken
 * out of the duration, so the largest one holds the rest (`HH` can pass 24).
 * Negative durations are zero.
 */
export function formatDuration(milliseconds: number, format: string): string {
  const plain = format.replace(/\[[^\]]*\]/g, '');
  const amounts: Record<string, number> = {};
  let rest = Math.max(0, milliseconds);
  for (const [unit, length] of UNITS) {
    if (!plain.includes(unit)) continue;
    const amount = Math.floor(rest / length);
    amounts[unit] = amount;
    rest -= amount * length;
  }
  return format.replace(TOKEN, (token: string, literal: string | undefined) => literal ?? String(amounts[token.charAt(0)]).padStart(token.length, '0'));
}
