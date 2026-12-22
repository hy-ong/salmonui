'use client';

// The built-in number formatting: a client component, because it reads the
// locale of the nearest LocaleProvider.

import { useLocale } from '@salmonui/core/internal/locale';
import { formatNumber, type FormatNumberOptions } from './format.js';

export interface StatisticNumberProps extends FormatNumberOptions {
  readonly value: number | string | bigint | null;
  readonly locale?: string | undefined;
}

export function StatisticNumber(props: StatisticNumberProps): string {
  const { value, locale, ...options } = props;
  // A fixed fallback, so the server and the browser format the same text.
  const resolved = useLocale(locale) ?? 'en-US';
  return value === null ? '-' : formatNumber(value, resolved, options);
}
