---
"@salmonui/inputs": minor
"@salmonui/locales": minor
---

`TextField` with `type="password"` shows an eye button that shows and
hides the characters, as a toggle with `aria-pressed`; `reveal={false}`
removes it. The FormRenderer `password` widget gets it too. The button is
named by the new `textField.showPassword` locale key ("Show password"),
translated in every locale of `@salmonui/locales`.
