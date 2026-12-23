---
'@salmonui/navigation': minor
---

Stepper variants and responsive layout.

- **Breaking:** a horizontal `Stepper` lays out vertically on viewports narrower than 40rem. Pass `responsive={false}` to keep it horizontal; `variant="inline"` always is.
- `items`, `subLabel`, the `dot`, `inline`, `navigation` and `panel` variants, `size="sm"`, `percent`, `startIndex`, a `status` with `'error'` and `renderIndicator`. The connector into an invalid step uses the danger color.
