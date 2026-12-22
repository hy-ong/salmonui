import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/statistic`: Statistic and StatisticTimer. Statistic is server-safe; the
// number formatting and the timer are client components in their own files.
export { Statistic } from './statistic/Statistic.js';
export { StatisticTimer } from './statistic/Timer.js';
export type { StatisticProps } from './statistic/Statistic.js';
export type { StatisticTimerProps } from './statistic/Timer.js';
export type { StatisticTone, StatisticPart } from './statistic/frame.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/statistic', 'salmon-statistic');
