export { LocaleProvider, useLocale } from './internal/locale-provider.js';
export type { LocaleProviderProps } from './internal/locale-provider.js';

// Declared in this module (not re-exported from another one), because the
// packages add their families with `declare module '@salmonui/core/locale'`
// and an augmentation only merges into a declaration of that same module.
// Next to each augmentation, `export type {} from '@salmonui/core/locale'`
// makes the published .d.ts load this module (an augmentation alone does not,
// and an application without a LocaleProvider would get TS2664); it emits no
// JavaScript.

/**
 * Text catalog of a `LocaleProvider`: per component family, the keys of that
 * component's `localeText` prop. A locale pack (`@salmonui/locales/zh-Hant`) is
 * one. Each package adds the types of its families, so a family is checked
 * once TypeScript has loaded its component's declarations. Any other family
 * is accepted unchecked; an application types its own by augmenting this
 * interface.
 */
export interface LocaleCatalog {
  readonly [family: string]: object | undefined;
}

/** `T` without its index signatures. */
type KnownKeys<T> = { [K in keyof T as string extends K ? never : number extends K ? never : K]: T[K] };

/**
 * `LocaleCatalog` with only the known families and, per family, only the
 * built-in keys. Check an override object with it (`satisfies
 * StrictLocaleCatalog`) to also find a misspelled family, and a misspelled
 * key of a family that accepts extra keys (`dataGrid`, `queryBuilder`).
 */
export type StrictLocaleCatalog = {
  [F in keyof KnownKeys<LocaleCatalog>]: KnownKeys<NonNullable<LocaleCatalog[F]>> | Extract<LocaleCatalog[F], undefined>;
};
