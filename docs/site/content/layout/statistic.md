---
title: Statistic
description: A titled value with locale-aware number formatting, precision, prefix and suffix, tones, sizes and a loading skeleton, plus a countdown and count-up timer.
category: Display
order: 46
demos: [statistic, statistic-timer]
---

`Statistic` shows one value with a title. It has no hooks, so it renders in
React Server Components; the number formatting and `StatisticTimer` are
client components. Both live in `@salmonui/layout/statistic` with one
stylesheet.

```tsx
import { Statistic, StatisticTimer } from '@salmonui/layout/statistic';
import '@salmonui/layout/statistic/styles.css';

<Statistic title="Revenue" value={48250.5} format={{ style: 'currency', currency: 'USD' }} />;
<StatisticTimer title="Offer ends in" value={endsAt} onFinish={refresh} />;
```

`Statistic.Timer` is the same component as `StatisticTimer`.

<!-- demo: statistic -->

## Value

- `value`: a number, bigint or string. A decimal string such as
  `'12345678901234567890.5'` keeps every digit; other strings show as they
  are. Omitted it is `0`; `null` shows `-`.
- `precision`: fixed number of fraction digits, rounded. Without it every
  decimal shows, unless `format` sets its own fraction digits.
- `format`: `Intl.NumberFormat` options, for currency, percent or compact
  notation. `precision` wins over its fraction digits.
- `groupSeparator` and `decimalSeparator` replace the locale's own;
  `groupSeparator=""` removes grouping.
- `locale`: default the nearest `LocaleProvider`, else `en-US`.
- `formatValue(value)` replaces the built-in formatting.

## Appearance

- `title`, `prefix` and `suffix` accept any content.
- `tone`: `'neutral'` (default), `'primary'`, `'info'`, `'success'`,
  `'warning'` or `'danger'`.
- `size`: `'sm'`, `'md'` (default) or `'lg'`.
- `loading` replaces the value, prefix and suffix with a skeleton and sets
  `aria-busy`.
- `classNames` and `styles` reach the `title`, `content`, `value`, `prefix`
  and `suffix` parts.

<!-- demo: statistic-timer -->

## Timer

`StatisticTimer` takes the same appearance props and:

- `value`: the target time of a countdown, or the start time of a count up,
  in milliseconds since the epoch or as a `Date`.
- `direction`: `'down'` (default) or `'up'`.
- `format`: default `'HH:mm:ss'`. The units are `Y` (365 days), `M` (30
  days), `D`, `H`, `m`, `s` and `S` (milliseconds); a repeated letter sets the
  zero padding and `[...]` is literal text. The largest unit in the format
  holds the rest, so `HH` can pass 24.
- `onValueChange(milliseconds)`: the time left or elapsed, on each tick.
- `onFinish()`: once, when a running countdown reaches zero. It is not called
  for a target that had already passed.

The server render and hydration keep the space of the value without showing
a time; the clock starts in the browser.

## Accessibility

The timer value has `role="timer"`, so screen readers do not announce each
tick.

## CSS hooks

`.salmon-statistic` (`data-size`, `data-tone`, `data-loading`),
`.salmon-statistic-title`, `.salmon-statistic-content`,
`.salmon-statistic-prefix`, `.salmon-statistic-value` (`data-pending`),
`.salmon-statistic-suffix` and `.salmon-statistic-skeleton`.

API reference: [`@salmonui/layout/statistic`](/docs/reference/layout/statistic).
