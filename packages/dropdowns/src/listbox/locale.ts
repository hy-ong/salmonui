/** A `{param}` template, or plural forms keyed by `Intl.PluralRules` category. */
export type ListboxLocaleMessage = string | { readonly [category in Intl.LDMLPluralRule]?: string };

/** Static texts of `Listbox`. Plain JSON, safe to pass from a server component. */
export interface ListboxLocaleText {
  readonly noData: ListboxLocaleMessage;
  readonly noResults: ListboxLocaleMessage;
  readonly loading: ListboxLocaleMessage;
  readonly loadError: ListboxLocaleMessage;
  readonly retry: ListboxLocaleMessage;
  readonly searchLabel: ListboxLocaleMessage;
  readonly selectAll: ListboxLocaleMessage;
  /** `{count}`: matches after a search (live region). */
  readonly resultCount: ListboxLocaleMessage;
  /** `{max}` (also chooses the plural form): announced when `maxSelected` is reached. */
  readonly selectionLimit: ListboxLocaleMessage;
  /** `{label}`, `{position}`, `{count}`: announced after a keyboard reorder. */
  readonly moved: ListboxLocaleMessage;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly listbox?: Partial<ListboxLocaleText> | undefined;
  }
}

export const LISTBOX_DEFAULT_LOCALE_TEXT: ListboxLocaleText = Object.freeze({
  noData: 'No items',
  noResults: 'No matches found',
  loading: 'Loading…',
  loadError: 'Failed to load items',
  retry: 'Retry',
  searchLabel: 'Search',
  selectAll: 'Select all',
  resultCount: { zero: 'No results', one: '1 result', other: '{count} results' },
  selectionLimit: 'Selection limit of {max} reached',
  moved: '{label} moved to position {position} of {count}',
});

/** Formats one message: plural form by `count` in `locale` (default the runtime's), then `{param}` substitution. Never throws. */
export function formatListboxText(message: ListboxLocaleMessage, params: Readonly<Record<string, string | number>> = {}, locale?: string): string {
  let template = message as string;
  if (typeof message !== 'string') {
    template = message.other ?? '';
    try {
      template = (params['count'] ? undefined : message.zero) ?? message[new Intl.PluralRules(locale).select((params['count'] as number | undefined) ?? 0)] ?? template;
    } catch {}
  }
  return template.replace(/\{(\w+)\}/g, (all, key: string) => (params[key] ?? all) as string);
}
