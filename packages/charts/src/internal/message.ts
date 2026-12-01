// Built-in text of the chart families: a `{param}` template, or plural forms
// chosen by `Intl.PluralRules` for `count` (the `LocaleMessage` of the Data
// Grid catalog). English defaults that differ for one item are picked where
// they are used: the English text stays English under any `locale`. The
// calendars formatter (`core/internal/dates/text.ts`) has no plural category
// for function texts (`ChartText.moreRows`) and is larger than the family
// budgets allow. No `#viz` import: the barcode entries use this module too.

import type { LocaleMessage } from '@salmonui/core/format';

export type { LocaleMessage };

/** The plural category of `count`. */
export const pluralOf = (count: number, locale: string | undefined): Intl.LDMLPluralRule => new Intl.PluralRules(locale).select(count);

/** Formats one message: plural form by `params.count` (`zero` also matches exactly 0), then `{param}` placeholders. */
export const formatMessage = (message: LocaleMessage, params: Readonly<Record<string, string | number>>, locale?: string): string =>
  (typeof message === 'string' ? message : (!params.count && message.zero) || message[pluralOf(params.count as number, locale)] || message.other).replace(/{(\w+)}/g, (all, key) => (params[key] ?? all) as string);
