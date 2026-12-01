---
"@salmonui/locales": minor
"@salmonui/core": minor
"@salmonui/buttons": minor
"@salmonui/charts": minor
"@salmonui/data-grid": minor
"@salmonui/dropdowns": minor
"@salmonui/editors": minor
"@salmonui/inputs": minor
"@salmonui/kanban": minor
"@salmonui/layout": minor
"@salmonui/navigation": minor
"@salmonui/pivot-table": minor
"@salmonui/rich-text": minor
---

Locale packs move to a new package, `@salmonui/locales`, with one entry per
locale.

**BREAKING CHANGE: `@salmonui/core/locale/zh-TW` is removed.** Install
`@salmonui/locales` and change the import path. The exports (`zhTW`,
`locale` and every family) keep their names:

```diff
- import { zhTW } from '@salmonui/core/locale/zh-TW';
+ import { zhTW } from '@salmonui/locales/zh-TW';
```

`LocaleProvider`, `useLocale` and the types stay in `@salmonui/core/locale`.
`@salmonui/core` no longer contains a locale pack.

**Locale packs**

- `@salmonui/locales/<tag>` has the packs of the CLDR locales whose
  translation is complete, now including `en` and `zh-Hant`. Locales without
  wording of their own share the text of their CLDR parent.
- `LocalePack`, from `@salmonui/locales/en`, checks a complete pack of your
  own (`satisfies LocalePack`).
- `zhTW` has the new keys below. `zhTW.kanban.position` and
  `zhTW.kanban.addCard` are now `{ withLane, withoutLane }` objects instead
  of strings; code that reads them as strings must handle both.

**Types**

- `LocaleCatalog` is now an interface that each package extends with its
  families; import it as before. Once a component's types are loaded, keys
  and values the provider did not check before can become compile errors,
  including `undefined` keys under `exactOptionalPropertyTypes`.
- An application family with the name of a Salmon UI family (such as
  `message` or `button`) must match its type. Other families, partial
  overrides, spreads and complete packs still work.
- `LocaleCatalog[family]` is a concrete type once its package is loaded,
  not always `object | undefined`. As an interface, `LocaleCatalog` may no
  longer be assignable to types such as `Record<string, unknown>`.
- New `StrictLocaleCatalog` (`@salmonui/core/locale`) also finds misspelled
  families and, for `dataGrid` and `queryBuilder`, misspelled keys.
- New exported types: `TagGroupLocaleText`, `ButtonLocaleText`,
  `ColorAreaLocaleText`, `ColorFieldLocaleText`,
  `ColorSwatchPickerLocaleText`, `RangeSelectorText`, `StockChartText`,
  `SparklineText`, `BarcodeText` and `KanbanLaneText`.
- These texts now also take plural forms, so code that reads their types as
  strings may need a change: three keys of `RichTextEditorLocaleText`
  (`matches`, `characters`, `charactersOf`), the count messages of Kanban,
  PivotTable and FileUpload, `OtpFieldLocaleText.incomplete` and
  `RatingLocaleText.item`. A complete `RichTextEditorLocaleText` or
  `KanbanLocaleText` object needs the new keys.

**Text**

- More component text can be set with props and `LocaleProvider`: chart
  kinds, summaries, announcements and data tables, stock chart indicators
  and periods, Sparkline (`sparkline`), the barcode components (`barcode`,
  with new `localeText` and `locale` props), the Button loading text
  (`button`), and more of Kanban, PivotTable, the rich text editors and the
  inputs. The default English text does not change.
- HeatMap, TreeMap, SankeyChart and GeoMap summaries now use the chart name
  from `text`. The automatic name of a chart also ends at `。`, `।` and `۔`,
  so a custom `description` in those scripts can give a shorter name.

**Fixes**

- `@salmonui/rich-text`: the built-in emoji list has the right characters
  again. Broken characters already saved in documents are not converted.
