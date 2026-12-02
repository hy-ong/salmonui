---
title: Locale provider
description: Localize every Salmon UI component at once with LocaleProvider and a pack from @salmonui/locales, override single strings, nest providers, and write your own locale pack.
category: Globalization and Localization
order: 117
demos: [locale-zh-hant]
---

Every Salmon UI component takes its visible and assistive text from a
`localeText` prop over built-in English, and its dates, numbers and plural
rules from a `locale` prop. `LocaleProvider` sets both for a whole subtree,
so an application localizes once instead of on every instance. It works
for every category, not only the Data Grid: pagers, pickers, dropdowns,
form validation messages, dialogs, toasts and the rest read the same
provider.

## Setup

The locale packs are in their own package, `@salmonui/locales`, at the same
version as the other `@salmonui/*` packages:

```sh
npm install @salmonui/locales
```

Wrap the application (or the part of it to localize) in the provider and
pass a locale pack:

```tsx
import { LocaleProvider } from '@salmonui/core/locale';
import { zhHant } from '@salmonui/locales/zh-Hant';

export function App() {
  return (
    <LocaleProvider locale="zh-Hant" localeText={zhHant}>
      <OrdersPage />
    </LocaleProvider>
  );
}
```

`LocaleProvider` renders no element. It takes two props, both optional:

| Prop | Type | Meaning |
| --- | --- | --- |
| `locale` | `string` | BCP 47 locale for every `Intl` format, plural rule and collation below it (dates, numbers, currency, month and weekday names, first day of the week) |
| `localeText` | `LocaleCatalog` | Text per component family: `{ pager: {...}, dataGrid: {...}, datePicker: {...}, ... }`, each entry with the keys of that component's `localeText` prop |

Without a provider every component shows its built-in English text and
uses its own `locale` prop; an application that never renders a provider
pays only a context read per component and imports no pack.

<!-- demo: locale-zh-hant -->

## Locale packs

Each pack is one entry, `@salmonui/locales/<tag>`, named after its BCP 47
tag: `@salmonui/locales/zh-Hant` is Traditional Chinese and
`@salmonui/locales/en` the built-in English, for example for an English
section inside a translated application. The tags are the locales of
Unicode CLDR 49; a locale has an entry
once its translation, or the one it shares, is complete. A pack is plain
data with no React import, so it loads on the server and in the browser
alike. It exports:

- The whole catalog, every component family, under the tag without its
  hyphens and with a capital after each: `zhHant`, `zhHant`, `enPH`.
- One named export per family (`pager`, `dataGrid`, `datePicker`,
  `select`, `textField`, `validation`, `dialog`, `tabs`, `breadcrumbs`,
  ...), the same objects the catalog holds.
- `locale`: the tag (`'zh-Hant'`).

A regional locale without wording of its own has the text of its CLDR
parent: `zh-Hant-MO` is the `zh-Hant-HK` text under another tag. A default region
has no entry: import `pt` and set `locale="pt-BR"` on the provider. For a
former tag such as `iw`, use the current one (`Intl.getCanonicalLocales('iw')`
returns `['he']`). The comment on a pack's exports says when its
translation has not been reviewed yet.

`barcode.emptyValue` and `barcode.unknownType` are `undefined` in the
English packs, because the barcode components word them differently: each
component keeps its own English text.

The family names are the component names in camelCase. Two families are
shared: `validation` holds the field validation messages every input uses
(`validationRequired`, ...), and `dialog` names the dialog close button.

### Whole catalog or per family

`zhHant` is the simplest choice and covers every component, including ones
added later. An application that renders only a few families can import
just those and let the bundler drop the rest:

```tsx
import { LocaleProvider } from '@salmonui/core/locale';
import { dataGrid, datePicker, locale, pager, select, validation } from '@salmonui/locales/zh-Hant';

const text = { dataGrid, datePicker, pager, select, validation };

<LocaleProvider locale={locale} localeText={text}>
  <OrdersPage />
</LocaleProvider>;
```

Keep the catalog object stable: define it at module level (or memoize it)
rather than building a new object on every render, so components that
compile their text once per catalog do not recompute.

## Your own text

There are three ways to use your own text, from one instance to a whole
language:

- One instance: the component's `localeText` prop (see
  [Precedence](#precedence)).
- Some strings of a pack: a nested provider whose overrides are checked
  with `StrictLocaleCatalog` (see
  [Type checking and completion](#type-checking-and-completion)), or a
  spread of the pack.
- A complete pack for another language, checked with `LocalePack` (see
  [Writing a locale pack](#writing-a-locale-pack)).

A pack is a frozen object; spread it to change a few keys and keep the
rest:

```tsx
import { zhHant } from '@salmonui/locales/zh-Hant';

const text = {
  ...zhHant,
  pager: { ...zhHant.pager, pageSize: '每頁顯示' },
  validation: { ...zhHant.validation, validationRequired: '必填' },
};

<LocaleProvider locale="zh-Hant" localeText={text}>…</LocaleProvider>;
```

Message syntax is the same as on each component's `localeText` prop:
`{param}` placeholders and, where a component documents them, plural forms
(`one`, `other`, ...) chosen for the provider's `locale` (see
[Plural forms](#plural-forms)). A few families
take functions for text that is built from a value, such as TagGroup's
`remove(label)`, ColorPicker's `colorName(color)` and `hueName(hue)`, the
dialog's `resizeEdge(edge)` and Gauge's `pointer(gauge, n)`; override them
with a function too. Kanban's `position` and `addCard` also take
`{ withLane, withoutLane }`, one sentence for boards with swimlanes and one
for boards without.

Badge, Progress, Spinner and Avatar are safe to render as Server
Components, so they read no context: set their own `locale` and
`localeText` props (AvatarGroup's `more(count)`). Charts take their text
from a `text` prop instead of `localeText` (`stockText` on StockChart): the
provider's `chart`, `sparkline`, `bulletChart`, `stockChart`,
`rangeSelector`, `heatMap`, `treeMap`, `sankeyChart`, `pieChart`,
`funnelChart`, `gauge` and `geoMap` entries fill it, the automatic summary
sentences included. `description` still replaces a whole summary. The
barcode components share the `barcode` entry and take a `localeText` prop.

### Plural forms

A text with plural forms is an object keyed by the plural categories of the
language; `other` is required. Most texts choose the form by `{count}`.
Some use another number:

| Text | Number |
| --- | --- |
| `validationMinLength`, `validationMaxLength` (`validation`, `dataGrid`, `queryBuilder`) | `{0}` |
| `validationRangeLength` | `{1}`, the upper limit |
| `otpField.incomplete`, `fileUpload.filesAdded`, `fileUpload.tooMany` | `{0}` |
| `rating.item` | `{1}`, the total |
| `listbox.selectionLimit` | `{max}` |
| `dateRangePicker.tooShort`, `scheduler.minLength` | `{min}` |
| `dateRangePicker.tooLong`, `scheduler.maxLength` | `{max}` |
| `recurrenceEditor` summaries | `{interval}` |

`one` is a plural category, not the number 1. In Russian and Ukrainian it
also covers 21 and 31, in Persian and French 0, and Chinese, Japanese and
Thai have no `one`. Keep the number in a form that several numbers use. The
optional `'=1'` form is used for exactly 1 in every language:

```ts
const overrides = {
  gantt: {
    conflictMessage: {
      '=1': 'Изменение нарушает зависимость «{task}» от «{predecessor}».',
      one: 'Изменение нарушает {count} зависимость.',
      few: 'Изменение нарушает {count} зависимости.',
      many: 'Изменение нарушает {count} зависимостей.',
      other: 'Изменение нарушает {count} зависимости.',
    },
  },
} satisfies StrictLocaleCatalog;
```

- As above, each form can use different placeholders of the text. In
  `treeView.moved`, `{label}` names a single item and `{count}` is the
  number of items.
- The Data Grid (`dataGrid`), Pager (`pager`), Listbox (`listbox`), charts
  and barcodes do not support `'=1'`. The types of `conversation`,
  `richTextEditor`, `fileUpload`, `otpField`, `rating` and the length
  validation messages do not include it: use it there only in a complete
  pack, whose `LocalePack` type accepts it.
- Recurrence summaries (`recurrenceEditor`) use `'=1'` for an interval or
  count of 1, then `one`, also in languages without that category: the
  zh-Hant summary reads 「每週」 for an interval of 1 and 「每 2 週」 for 2.
  Languages such as Russian need both forms. See
  [RecurrenceEditor](/docs/calendars/recurrence-editor) for the optional
  whole sentences and the ordinals that agree with the weekday.

### Type checking and completion

`LocaleCatalog` knows the families of the components your project uses:
once TypeScript loads a component's types (any import of its subpath), its
family has completion, and an object literal passed to the provider is
checked for misspelled keys and wrong values. Families of packages you do
not install are accepted unchecked, so a whole pack always fits.

`LocaleCatalog` also accepts families it does not know, so it cannot find a
misspelled family name. Check an override object with
`StrictLocaleCatalog`, which has only the known families and their built-in
keys. A nested provider then merges it over the pack, key by key:

```tsx
import { LocaleProvider, type StrictLocaleCatalog } from '@salmonui/core/locale';
import { zhHant } from '@salmonui/locales/zh-Hant';

const overrides = {
  pager: { pageSize: '每頁顯示' },
} satisfies StrictLocaleCatalog;

<LocaleProvider locale="zh-Hant" localeText={zhHant}>
  <LocaleProvider localeText={overrides}>…</LocaleProvider>
</LocaleProvider>;
```

- `dataGrid` and `queryBuilder` accept extra keys (such as a custom
  operator's `operator<Name>`). Use `LocaleCatalog` for those;
  `StrictLocaleCatalog` rejects them. The strict check does not reach into
  `gantt.grid`, which accepts extra keys too.
- TypeScript checks unknown keys only where an object literal is written.
  Put `satisfies` on the literal itself: in an object first stored in a
  variable without a type, a misspelled key next to a correct one is not
  found.
- With `exactOptionalPropertyTypes`, most keys cannot be `undefined`: an
  `undefined` value would hide the outer provider's text. A whole family
  can be.

Your own components can have a typed family too. Add it in any module of
the application:

```ts
import type {} from '@salmonui/core/locale';

declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly appHeader?: { readonly title?: string } | undefined;
  }
}
```

## Precedence

From strongest to weakest, for each key:

1. The component's own `localeText` prop.
2. The nearest `LocaleProvider` whose catalog has that family and key.
3. Outer providers, in order.
4. The component's built-in English text.

`locale` follows the same order: a component's own `locale` prop wins over
the nearest provider's. So a single instance can still differ from the
rest of the page:

```tsx
<LocaleProvider locale="zh-Hant" localeText={zhHant}>
  {/* Every pager reads 「每頁筆數」, this one reads 「每頁訂單」. */}
  <Pager totalCount={480} pageSizeOptions localeText={{ pageSize: '每頁訂單' }} />
  {/* Dates in this picker are formatted for Japan; its strings stay zh-Hant. */}
  <DatePicker label="出貨日" locale="ja-JP" />
</LocaleProvider>
```

## Nesting

Providers nest. An inner provider merges over the outer one per family,
key by key, so it only has to name what changes:

```tsx
<LocaleProvider locale="zh-Hant" localeText={zhHant}>
  <AppShell>
    {/* Same strings, Hong Kong formats. */}
    <LocaleProvider locale="zh-HK">
      <Reports />
    </LocaleProvider>
    {/* One family changed for this panel only. */}
    <LocaleProvider localeText={{ pager: { pageSize: '每頁顯示' } }}>
      <AuditLog />
    </LocaleProvider>
  </AppShell>
</LocaleProvider>
```

An inner provider without `locale` keeps the outer one's.

## Dates and numbers

The provider's `locale` drives every `Intl` formatter below it: column
formats of the Data Grid (`C0`, `N2`, `yMMMd`, ...), number fields, the
date and time pickers (field order, month and weekday names, first day of
the week), plural rules and sorting. Currency and time zone are not part of
the locale; pass them on the components that format money or instants
(`currency="TWD"`, `timeZone="Asia/Taipei"`). Pass a `timeZone` for
server rendering so the server and the browser format instants the same
way (see [Values, time zones and globalization](/docs/calendars/dates)).

The date pickers, the Scheduler, the RecurrenceEditor and the Gantt use the
Gregorian calendar in every language, also where `Intl` defaults to another
one (`th`, `fa`). The Data Grid, PivotTable, charts and chat components can
still use the default calendar of the locale. For one calendar on the whole
page, name it in the provider's `locale`: `th-TH-u-ca-gregory` or
`fa-IR-u-ca-gregory`, or `th-TH-u-ca-buddhist` to choose the Buddhist
calendar.

`useLocale()` returns the nearest provider's `locale` (or `undefined`
outside one), for application code that formats its own text:

```tsx
import { useLocale } from '@salmonui/core/locale';

function Total({ value }: { value: number }) {
  const locale = useLocale() ?? 'en-US';
  return <span>{new Intl.NumberFormat(locale, { style: 'currency', currency: 'TWD' }).format(value)}</span>;
}
```

The provider does not set the text direction or the document language: set
`lang` (and `dir` for right-to-left locales) on `<html>` or on a container
(see [Right-to-left](/docs/data-grid/rtl)).

## Next.js App Router

`LocaleProvider` is a Client Component, and the packs contain a few
functions (TagGroup's `remove(label)`, ColorPicker's `colorName(color)`), which
cannot be passed from a Server Component to a Client Component. Put the
provider and the pack in a small client wrapper and render it from the
root layout:

```tsx
// app/providers.tsx
'use client';

import type { ReactNode } from 'react';
import { LocaleProvider } from '@salmonui/core/locale';
import { zhHant } from '@salmonui/locales/zh-Hant';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider locale="zh-Hant" localeText={zhHant}>
      {children}
    </LocaleProvider>
  );
}
```

```tsx
// app/layout.tsx (a Server Component)
import type { ReactNode } from 'react';
import { Providers } from './providers';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

Pages and layouts below stay Server Components; every Salmon UI client
component they render reads the provider, including components passed
through Server Components as children. React context does not reach a
component that itself renders as a Server Component, so such a component
takes its text from its own `localeText` prop.

## Server rendering

The provider is plain React context with no effect and no browser read, so
server rendering (Next.js, Vite SSR, streaming) produces the localized
markup directly and hydration matches it: there is no English flash and no
hydration warning. Render the same `locale` and catalog on the server and
in the browser; a locale chosen per request (from a cookie or the
`Accept-Language` header) must reach the client as a prop, not be read
from `navigator.language` during render.

## Writing a locale pack

For a language without a pack, or with your own wording throughout, write a
complete pack and check it with `LocalePack`. It finds missing families and
keys, texts that cannot have plural forms, and wrong function signatures:

```ts
import type { LocalePack } from '@salmonui/locales/en';

export const myPack = {
  pager: {
    label: '...',
    // ... every key of the family
  },
  // ... every family
} satisfies LocalePack;
```

1. Start from the families of the `en` pack and translate every value.
   Keep the keys, the `{param}` placeholders and the function signatures.
   A text `LocalePack` types as a string or plural forms can have the
   forms of your language (see [Plural forms](#plural-forms)). Optional
   recurrence sentences can stay `''`, but not `{ other: '' }`.
2. Pass it to the provider: `<LocaleProvider locale="eo" localeText={myPack}>`.

`LocalePack` has the families of every package, so it suits a whole
language. A partial pack is fine too: a family or key it leaves out falls
back to the outer provider, then to English. Write that one with
`satisfies StrictLocaleCatalog` (from `@salmonui/core/locale`), which has
only the families of the components you use (see
[Type checking and completion](#type-checking-and-completion)).

### Contributing a pack

The packs of `@salmonui/locales` are generated from
`packages/locales/src/sources/<tag>/`: one file per package, with the same
families and keys as `en/`, and a `meta.json` with the translation's
`status` (`draft`, `needs-review` or `reviewed`). Regional locales such as
`en-CA` hold only the keys that differ, with their nested values and plural
forms written out. Most others take no source at all and inherit. Run
`npm run locales:check -- <tag>` to check a translation (no build needed);
it lists missing files, families and keys.
A `draft` has no public pack; a `reviewed` one names its reviewer.

The coverage test (`tooling/checks/tests/locale-coverage.test.mjs`) finds
every family the components read, compares the English source with the
built-in text of the registered families, and checks keys, placeholders,
plural forms and functions of every translation. A key added to a
registered family therefore cannot ship untranslated; the test cannot find
text that a component does not read from a family, nor judge a translation.

## Data Grid strings

The Data Grid's own catalog (`dataGrid` in a pack) has the same keys as
its `localeText` prop; see [Localization](/docs/data-grid/localization) for
the message format, number and date formats and the date editors.

## API reference

See [`LocaleProvider`](/docs/reference/core/locale/LocaleProvider),
[`useLocale`](/docs/reference/core/locale/useLocale) and
[`zhHant`](/docs/reference/locales/zh-Hant/zhHant) in the API reference.
