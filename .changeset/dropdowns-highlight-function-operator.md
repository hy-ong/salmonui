---
'@salmonui/dropdowns': patch
---

`highlightMatches` with a function `searchOperator` (such as `() => true` when the server filters) marks the first occurrence of the search text in each label, as `'contains'` does. Before, `Select` and `Combobox` marked only a match at the start of the label (the `'startsWith'` default), so text found in the middle was not marked, and `TreeSelect`, `Listbox` and `Mention` marked nothing. The `matches` that `renderItem` receives follow the same rule.
