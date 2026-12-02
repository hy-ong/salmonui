// Type contract of `LocaleCatalog` and `StrictLocaleCatalog`
// (docs/site/content/locale-provider.md). Compiles against dist/*.d.ts with
// every package loaded, so every family is known here.
import { LocaleProvider, type LocaleCatalog, type StrictLocaleCatalog } from '@salmonui/core/locale';
import { en, type LocalePack } from '@salmonui/locales/en';
import { zhHant } from '@salmonui/locales/zh-Hant';

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const expectType = <T extends true>(_: T): void => undefined;

// An application types its own family.
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly appHeader?: { readonly title?: string } | undefined;
  }
}

// Every family of a pack is typed.
expectType<Equal<Exclude<keyof typeof zhHant, keyof StrictLocaleCatalog>, never>>(true);
// Every key of a pack is a built-in key of the strict type.
type UnknownKeys = { [F in keyof typeof zhHant]: Exclude<keyof (typeof zhHant)[F], keyof NonNullable<StrictLocaleCatalog[F]>> };
expectType<Equal<UnknownKeys[keyof UnknownKeys], never>>(true);

// A whole pack, a spread pack, partial overrides and untyped families.
export const pack: LocaleCatalog = zhHant;
export const spread: LocaleCatalog = { ...zhHant, pager: { ...zhHant.pager, pageSize: 'Rows' } };
export const loose: LocaleCatalog = { pager: { pageSize: 'Rows' }, appHeader: { title: 'Orders' }, untyped: { anything: 1 } };
const overrides = {
  pager: { pageSize: 'Rows', pagerItems: { one: '1 row', other: '{count} rows' } },
  dialog: { close: 'Close' },
  validation: { validationRequired: 'Required' },
  appHeader: { title: 'Orders' },
} satisfies StrictLocaleCatalog;
export const element = (
  <LocaleProvider locale="zh-Hant" localeText={zhHant}>
    <LocaleProvider localeText={overrides} />
  </LocaleProvider>
);

// The English pack and the type of every complete pack fit the catalog too.
expectType<Equal<Exclude<keyof LocalePack, keyof StrictLocaleCatalog>, never>>(true);
export const englishPack: LocaleCatalog = en;
export const anyPack = (complete: LocalePack): LocaleCatalog => complete;
export const complete: LocalePack[] = [en, zhHant];
// An application's own complete pack: plural forms, and one Kanban sentence per board kind.
export const ownPack = {
  ...en,
  pager: { ...en.pager, pagerItems: { one: '{count} Eintrag', other: '{count} Einträge' } },
  kanban: { ...en.kanban, position: { withLane: '{column}, {lane}: {index}/{count}', withoutLane: '{column}: {index}/{count}' } },
} satisfies LocalePack;
// @ts-expect-error a text without plural forms
export const ownPlural = { ...en, pager: { ...en.pager, pageSize: { other: 'Zeilen' } } } satisfies LocalePack;
// @ts-expect-error missing families
export const ownIncomplete = { pager: en.pager } satisfies LocalePack;

// Misspelled keys and wrong values of a known family.
// @ts-expect-error misspelled key
export const key: LocaleCatalog = { pager: { pageSze: 'Rows' } };
// @ts-expect-error misspelled key next to a spread
export const spreadKey: LocaleCatalog = { ...zhHant, pager: { ...zhHant.pager, pageSze: 'Rows' } };
// @ts-expect-error misspelled key of an application family
export const appKey: LocaleCatalog = { appHeader: { titel: 'Orders' } };
// @ts-expect-error a message is a string or plural forms
export const value: LocaleCatalog = { pager: { pageSize: 1 } };
// @ts-expect-error a family is an object
export const family: LocaleCatalog = { untyped: 'text' };
// @ts-expect-error misspelled key in JSX
export const inline = <LocaleProvider localeText={{ pager: { pageSze: 'Rows' } }} />;

// A misspelled family needs the strict type.
export const looseFamily: LocaleCatalog = { pagr: { pageSize: 'Rows' } };
// @ts-expect-error misspelled family
export const strictFamily = { pagr: { pageSize: 'Rows' } } satisfies StrictLocaleCatalog;
// @ts-expect-error misspelled key
export const strictKey = { pager: { pageSze: 'Rows' } } satisfies StrictLocaleCatalog;

// A family may be undefined; a key only where its component's type says so.
export const undefinedFamily: LocaleCatalog = { pager: undefined, untyped: undefined };
export const undefinedStrict: StrictLocaleCatalog = { pager: undefined, dialog: { close: undefined } };
// @ts-expect-error an undefined key would hide the outer provider's text
export const undefinedKey: LocaleCatalog = { pager: { pageSize: undefined } };

// The Data Grid and the Query Builder accept extra keys; the strict type keeps the built-in ones.
export const extraKeys: LocaleCatalog = { dataGrid: { myMessage: 'Text' }, queryBuilder: { operatorSoundsLike: 'Sounds like' } };
export const builtIn = { dataGrid: { noRows: 'Empty', treeExpand: 'Open {row}' }, queryBuilder: { operatorLike: 'Like', validationRequired: 'Required' } } satisfies StrictLocaleCatalog;
// @ts-expect-error not a built-in key
export const strictGrid = { dataGrid: { noRowz: 'Empty' } } satisfies StrictLocaleCatalog;
// @ts-expect-error not a built-in key
export const strictQuery = { queryBuilder: { operatorSoundsLike: 'Sounds like' } } satisfies StrictLocaleCatalog;
// @ts-expect-error wrong value
export const gridValue: LocaleCatalog = { dataGrid: { noRows: 1 } };

// Coverage limit: a variable without a type keeps unknown keys next to known ones.
const untypedVariable = { pager: { pageSize: 'Rows', pageSze: 'Rows' } };
export const unchecked: LocaleCatalog = untypedVariable;
