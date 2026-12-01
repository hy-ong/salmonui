// `localeText` for the calendar components: the Data Grid message format (`LocaleMessage`:
// a `{param}` template or plural forms chosen by `Intl.PluralRules`) and its
// merge rule (English defaults, then the override bundle). The Data Grid
// module itself is not imported: its default catalog holds every grid
// string, which would exceed the calendar bundle budget.

import type { LocaleMessage as PluralMessage } from '@salmonui/core/format';

/**
 * The Data Grid `LocaleMessage`; plural forms may add `'=1'`, used for a count of exactly 1 in every language.
 * `one` is a plural category instead: it covers 21 in Russian, 0 in Persian, and nothing in Chinese.
 */
export type LocaleMessage = string | (Exclude<PluralMessage, string> & { readonly '=1'?: string });

const plurals = new Map<string, Intl.PluralRules>();

/** Formats one message: plural form by `params.count` (`'=1'` first when it is 1), then `{param}` placeholders. Never throws. */
export function formatMessage(message: LocaleMessage | undefined, params: Readonly<Record<string, string | number>> = {}, locale = 'en-US'): string {
  let template = message ?? '';
  if (typeof template !== 'string') {
    const n = params['count'];
    const forms = template as Readonly<Record<string, string | undefined>>;
    let form: string | undefined;
    if (typeof n === 'number') {
      let rules = plurals.get(locale);
      if (!rules) {
        try {
          rules = new Intl.PluralRules(locale);
        } catch {
          rules = new Intl.PluralRules('en-US');
        }
        plurals.set(locale, rules);
      }
      form = forms[['zero', '=1'][n] as string] ?? forms[rules.select(n)];
    }
    template = form ?? template.other;
  }
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (params[k] === undefined ? m : String(params[k])));
}

/** Text of a key: the override when given, else the default. */
export function textOf<K extends string>(defaults: Readonly<Record<K, LocaleMessage>>, overrides: Partial<Readonly<Record<K, LocaleMessage>>> | undefined, key: K, params?: Readonly<Record<string, string | number>>, locale?: string): string {
  return formatMessage(overrides?.[key] ?? defaults[key], params, locale);
}
