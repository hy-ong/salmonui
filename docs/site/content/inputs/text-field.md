---
title: TextField, SearchField and TextArea
description: Single and multi-line text inputs and a search input from @salmonui/inputs/text-field, on native input and textarea elements with labels, validation, adornments, addons, variants, counts and a clear button.
category: Components
order: 10
demos: [text-field-basics, text-field-native]
---

`TextField` is a single-line text input and `TextArea` its multi-line
counterpart. Both render a real `<label>`, a native
`<input>` or `<textarea>` inside the shared input group, and the field's
description and error (see [Field](/docs/inputs/field)).

```tsx
import { TextArea, TextField } from '@salmonui/inputs/text-field';
import '@salmonui/inputs/text-field/styles.css';

<TextField name="email" label="Email" type="email" clearable validation={{ required: true, email: true }} />
<TextArea name="notes" label="Notes" rows={3} autoResize resize="vertical" />
```

<!-- demo: text-field-basics -->

## Value

Pass `value` with `onValueChange` for a controlled field, or `defaultValue`
(or nothing) for an uncontrolled one that a form reset restores. A form reset
leaves a controlled value to its parent: no `onValueChange` fires.
`value` / `defaultValue` / `onValueChange(value, details)` with
`details.reason` `'input'`, `'clear'`, `'reset'` or `'trim'` and `details.source`.
Native `onChange` still fires on every edit. A controlled
value never moves the caret: React writes only the changed value.

## Trim

`trim` removes leading and trailing whitespace from the value for real: on
blur, and before a `Form` validates on submit. A controlled field gets
`onValueChange(trimmed, { reason: 'trim' })`; an uncontrolled one stores
it. The rules, `FormData` and the submitted data then see the trimmed
value. Default `false`.

```tsx
<TextField name="email" label="Email" trim validation={{ required: true, email: true }} />
```

## Native attributes

Every prop the component does not own goes to the native element: `type` (`'text' | 'password' | 'email' | 'tel' | 'url' |
'search'`; numbers use `NumberField`), `autoComplete` with the full token set,
`maxLength`, `rows`, `cols`, `inputMode`, `enterKeyHint`, `name`, `form`,
`required`, `pattern`, `spellCheck`, `aria-*` and `data-*`. `ref` is the
native element, so `ref.current.focus()`, `select()` and `setSelectionRange()`
are the native methods.

<!-- demo: text-field-native -->

## Search

`SearchField` is a `TextField` of `type="search"` with an attached search
button. `onSearch(value, details)` runs on Enter and the button
(`details.reason` `'submit'`) and when the field is cleared (`'clear'`).
`loading` shows a spinner in the button and holds `onSearch`.
`searchButton` replaces the magnifier icon, `searchButton={false}` removes
the button, and `primaryButton` draws it in the primary color. Enter that
confirms an IME composition does not search. An icon button is named by
`localeText.search` ("Search"). It takes every `TextField` prop except
`type`, `endAddon` and the reveal props.

```tsx
<SearchField label="Orders" clearable loading={pending} onSearch={(value) => load(value)} />
<SearchField label="Orders" searchButton="Search" primaryButton onSearch={load} />
```

`TextField` and `TextArea` call `onEnterPress(event)` for the same Enter.

## Variants, addons and warning

- `variant`: `'outlined'` (default), `'filled'`, `'borderless'` or
  `'underlined'`. MaskedField, NumberField, ColorField and OtpField take it
  too.
- `startAddon` and `endAddon` attach a box outside the border: text, a
  button or a select. Adornments sit inside the border.
- `warning` marks the field with the warning color. It blocks nothing and
  adds no message: say what is wrong in `description`. An error wins.

```tsx
<TextField label="Site" startAddon="https://" endAddon=".com" />
<TextField label="Amount" warning description="Above the usual amount" variant="filled" />
```

## Count

`showCount` shows the length inside a `TextField` and below a `TextArea`:
`12 / 100` with a limit, `12` without one, in the locale's digits. It counts
UTF-16 code units up to the native `maxLength`, so the count and the
browser's limit agree. The counter is part of the input's
`aria-describedby`, not a live region. At the limit it turns to the warning
color and past it to the danger color.

`count` changes the rule: `measure(value)` returns the length, `max` is a
limit that allows longer text, `truncate(value, max)` shortens an edit that
goes over it (after an IME composition, not during it), and
`format({ value, length, max })` returns the counter's content.

```tsx
<TextField label="Title" showCount count={{ max: 20, measure: (value) => [...value].length, truncate: (value, max) => [...value].slice(0, max).join('') }} />
```

## Password reveal

A `type="password"` field shows an eye button at its end that switches the
characters between hidden and shown (the native input's `type` turns
`'text'` while shown). `reveal={false}` removes it; other types ignore
`reveal`. The button is named by `localeText.showPassword` ("Show password")
in both states, and `aria-pressed` tells whether the characters show. A
pointer press leaves focus and caret in the input. The button is hidden
while the field is disabled and stays on a read-only field.
`revealed` / `defaultRevealed` / `onRevealedChange` control it, and
`renderRevealIcon(revealed)` replaces the eye.

```tsx
<TextField name="password" label="Password" type="password" autoComplete="current-password" />
<TextField name="pin" label="PIN" type="password" reveal={false} />
```

## TextArea

- `resize`: `'vertical' | 'horizontal' | 'both' | 'none'` (default
  `'both'`).
- `autoResize` grows the textarea with its content. Browsers with
  `field-sizing: content` size it in CSS; elsewhere the component reads
  `scrollHeight` once per value change and writes the height once.
  `rows` is then the minimum height in lines: the textarea starts that
  tall and grows past it with longer content. `maxRows` caps the growth at
  that many lines (`data-max-rows`); longer content scrolls inside the
  textarea, and the cap wins over a larger `rows`. Without `autoResize`
  `maxRows` does nothing.
- Adornments lay themselves out; there are no flow or orientation options
  (see [Design notes](#design-notes)).

## Keyboard

| Key | Action |
| --- | --- |
| Typing, arrows, Home / End | Native text editing |
| Enter | `onEnterPress`; in a `SearchField` also `onSearch` |
| Escape | Clears a `clearable` field with a value |
| Tab | Moves to the next field (the clear button is not a tab stop; the password reveal button is) |
| Space / Enter on the reveal button | Shows or hides the password |

Screen readers hear a native textbox named by the label, described by the
description and, while shown, the error.

## SSR

Server and client render the same markup: ids come from `useId`, and
`autoResize` measures only after mount (browsers with `field-sizing:
content` need no measuring at all). The field works before hydration as a
plain labelled input that submits with its form.

## Design notes

- there are no adornment flow or orientation options. Adornments
  are `ReactNode`s that lay themselves out, so two enums for their flow
  would add surface without capability; wrap stacked adornments in your own
  flex container.

Shared field behavior (static label, no `width` prop, no persistence, ...)
is listed on [Field](/docs/inputs/field#design-notes).

## API

| Prop | Type | Default |
| --- | --- | --- |
| `value`, `defaultValue` | `string` | `''` |
| `onValueChange` | `(value, { source, reason }) => void` | |
| `label`, `description` | `ReactNode` | |
| `errorMessage` | `ReactNode \| ({ errors }) => ReactNode` | first error |
| `invalid` | `boolean` | |
| `validation` | rule object ([Form](/docs/inputs/form)) | |
| `validateOn` | `'blur' \| 'change' \| 'submit'` | Form's, else `'blur'` |
| `clearable` | `boolean` | `false` |
| `trim` | `boolean` | `false` |
| `showCount` | `boolean` | `false` |
| `count` | `{ measure, max, format, truncate }` | `maxLength` in UTF-16 code units |
| `onEnterPress` | `(event) => void` | |
| `variant` | `'outlined' \| 'filled' \| 'borderless' \| 'underlined'` | `'outlined'` |
| `warning` | `boolean` | `false` |
| `startAddon`, `endAddon` (TextField) | `ReactNode` | |
| `startAdornment`, `endAdornment` | `ReactNode` | |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `fullWidth` | `boolean` | `false` |
| `requiredMark` | `boolean`: the required asterisk and `aria-required` without the native constraint ([Required marks](/docs/inputs/form#marking-without-validation)) | the `Form`'s |
| `localeText` | `{ clear, showPassword, search, validation* }` | English |
| `classNames` | `{ group, input, label, description, error }` | |
| `type` (TextField) | text input types | `'text'` |
| `reveal` (TextField) | `boolean`, for `type="password"` | `true` |
| `revealed`, `defaultRevealed`, `onRevealedChange` (TextField) | `boolean`, `(revealed) => void` | `false` |
| `renderRevealIcon` (TextField) | `(revealed) => ReactNode` | eye icon |
| `onSearch` (SearchField) | `(value, { source, reason }) => void` | |
| `loading`, `primaryButton` (SearchField) | `boolean` | `false` |
| `searchButton` (SearchField) | `ReactNode`, `false` for none | magnifier icon |
| `resize`, `autoResize` (TextArea) | see above | `'both'`, `false` |
| `maxRows` (TextArea, with `autoResize`) | `number` | no limit |

`ref` is the native `<input>` (TextField, SearchField) or `<textarea>` (TextArea); every
other native attribute is passed through. Full signatures:
[`@salmonui/inputs/text-field` API reference](/docs/reference/inputs/text-field).
