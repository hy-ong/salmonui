// Statistic: a titled value with a prefix and a suffix. No hooks or context,
// so it renders in React Server Components; `formatValue` is called here, and
// the built-in formatting is a client component that gets serializable props.

import type { ReactElement, ReactNode } from 'react';
import { StatisticFrame, type StatisticBaseProps } from './frame.js';
import { StatisticNumber } from './number.js';
import { StatisticTimer } from './Timer.js';

export interface StatisticProps extends StatisticBaseProps {
  /** A number, bigint or decimal string; other strings show as they are. Default `0`; `null` shows `-`. */
  readonly value?: number | string | bigint | null | undefined;
  /** Fixed number of fraction digits, rounded. */
  readonly precision?: number | undefined;
  /** `Intl.NumberFormat` options (currency, percent, compact); `precision` wins over its fraction digits. */
  readonly format?: Intl.NumberFormatOptions | undefined;
  /** Replaces the locale's group separator; `''` removes grouping. */
  readonly groupSeparator?: string | undefined;
  /** Replaces the locale's decimal separator. */
  readonly decimalSeparator?: string | undefined;
  /** BCP 47 locale. Default: the nearest `LocaleProvider`, else `en-US`. */
  readonly locale?: string | undefined;
  /** Replaces the built-in formatting. */
  readonly formatValue?: ((value: number | string | bigint | null) => ReactNode) | undefined;
}

/** Statistic (`.salmon-statistic`, `data-size`, `data-tone`, `data-loading`). */
export function Statistic(props: StatisticProps): ReactElement {
  const { value = 0, precision, format, groupSeparator, decimalSeparator, locale, formatValue, ...rest } = props;
  return (
    <StatisticFrame {...rest}>
      {formatValue ? (
        formatValue(value)
      ) : (
        <StatisticNumber
          value={value}
          locale={locale}
          precision={precision}
          format={format}
          groupSeparator={groupSeparator}
          decimalSeparator={decimalSeparator}
        />
      )}
    </StatisticFrame>
  );
}

Statistic.Timer = StatisticTimer;
