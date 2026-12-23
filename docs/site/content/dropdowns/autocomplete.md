---
title: AutoComplete
description: AutoComplete from @salmonui/dropdowns/auto-complete - a text field with suggestions whose value is the text, with backfill, a custom input and remote suggestions.
category: Components
order: 35
demos: [autocomplete, autocomplete-remote]
---

`AutoComplete` is a text field with suggestions. Its value is the text of the
input: any text is valid, and picking a suggestion fills in its value. Use
[Combobox](/docs/dropdowns/combobox) when the value must come from the list.

```tsx
import { AutoComplete } from '@salmonui/dropdowns/auto-complete';
import '@salmonui/dropdowns/auto-complete/styles.css';

<AutoComplete label="City" data={cities} />
```

<!-- demo: autocomplete -->

## Value and events

`value` / `defaultValue` hold a string. `onValueChange(text, event)` fires on
every keystroke; `event.reason` is `'input'`, `'select'` (`event.item` is the
picked item), `'clear'` or `'reset'`.

```tsx
const [text, setText] = useState('');
<AutoComplete label="Email" data={DOMAINS.map((d) => `${text.split('@')[0]}@${d}`)} value={text} onValueChange={setText} />
```

Items with a `value` and a `label` list the label and fill in the value.

## Suggestions

Typing filters `data` with `searchOperator` (`'contains'` by default);
`searchOperator={() => true}` keeps every item, for suggestions the parent
computes from the text. Without a match no popup shows, unless `renderEmpty`
is set.

| Prop | Meaning |
| --- | --- |
| `autoHighlight` | The suggestion whose label is the typed text, else the first one, becomes active, so Enter picks it; default `true` |
| `backfill` | Arrow keys show the active suggestion in the input; it becomes the value when picked; default `false` |
| `minSearchLength` | Characters before suggestions show; default 0 |
| `openOnClick` | A click in the input opens the suggestions; default `true` |
| `clearable` | The clear button; default `false` |
| `maxResults`, `highlightMatches`, `searchSort`, `renderItem`, `getItemGroup` | As on [Combobox](/docs/dropdowns/combobox) |

`data` also takes a remote source, as on the other
[dropdowns](/docs/dropdowns/dropdown-popup-data#remote-data).

<!-- demo: autocomplete-remote -->

## Custom input

`renderInput(props)` renders another input. Spread the props onto it, `ref`
included; it brings its own frame, adornments and clear button:

```tsx
<AutoComplete aria-label="Note" data={phrases} renderInput={(props) => <textarea {...(props as object)} rows={3} />} />
```

## Keyboard

| Key | Action |
| --- | --- |
| Arrow Down / Up | Open; move the active suggestion |
| Enter | Pick the active suggestion; without one the key reaches the form |
| Escape | Close; a second Escape clears the text with `clearable` |
| Tab | Move on, keeping the text |

The field parts, `name`, `size`, `variant`, `warning` and styling are those of
[Forms and appearance](/docs/dropdowns/dropdown-forms), and the texts are the
`combobox` family's. Every prop is in the
[API reference](/docs/reference/dropdowns/auto-complete).
