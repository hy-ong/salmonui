---
'@salmonui/notifications': minor
---

`Spinner` takes `showLabel`: the `label` is shown as text after the ring (below it in an overlay), in `.salmon-spinner__label` with `--salmon-text-secondary`, instead of only to assistive technology. The visible text replaces the visually hidden copy, so the `role="status"` content is the same and the label is announced once. Without `showLabel` the spinner renders as before.
