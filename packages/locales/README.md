# @salmonui/locales

Locale packs for Salmon UI: the text of every component family, one tree-shakable entry per CLDR locale.

```sh
npm install @salmonui/core @salmonui/locales
```

Pass a pack to the `LocaleProvider` of `@salmonui/core`:

```tsx
import { LocaleProvider } from '@salmonui/core/locale';
import { zhHant } from '@salmonui/locales/zh-Hant';

<LocaleProvider locale="zh-Hant" localeText={zhHant}>
  <App />
</LocaleProvider>;
```

- One entry per locale, `@salmonui/locales/<tag>`, with the BCP 47 tag of a
  Unicode CLDR locale, such as `zh-Hans` or `zh-Hant`. A locale has an entry
  once its translation, or the one it shares, is complete.
- Each entry exports the whole catalog (`zhHant`, `en`, `zhHant`, ...), every
  family by name (`pager`, `dataGrid`, ...) and its tag as `locale`.
  Bundlers keep only the families you import.
- Plain data: no dependencies, no React, no DOM. ESM only,
  `sideEffects: false`.
- Only the packs are public; other files of the package are not.
- Packs marked "Translation not reviewed yet" are complete but still need a
  review by a speaker of the language.

To change some strings, check an object with `satisfies StrictLocaleCatalog`
(from `@salmonui/core/locale`) and pass it to a nested provider. To write a
complete pack of your own, check it with the type of a pack:

```ts
import type { LocalePack } from '@salmonui/locales/en';

export const myPack = {
  // every family with every key
} satisfies LocalePack;
```

See the [locale provider guide](https://salmonui.dev/docs/data-grid/locale-provider)
for details.

Every `@salmonui/*` package of an application must resolve to the same
version (they are released together).

## License

MIT. Which packs share their text is derived from Unicode CLDR data; see
[THIRD_PARTY_LICENSES.md](https://github.com/hy-ong/salmonui/blob/main/THIRD_PARTY_LICENSES.md#cldr-data).
