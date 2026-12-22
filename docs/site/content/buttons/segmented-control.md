---
title: SegmentedControl
description: A segmented control built from options, with string or number values, one option always selected, equal-width and pill layouts and native form submission.
category: Components
order: 45
demos: [segmented-control]
---

```tsx
import { SegmentedControl } from '@salmonui/buttons/button';
import '@salmonui/buttons/button/styles.css';

<SegmentedControl aria-label="View" options={['Day', 'Week', 'Month']} onValueChange={setView} />;
```

`SegmentedControl` always has one option selected: the first enabled one when
neither `value` nor `defaultValue` is set. Clicking the selected option keeps
it. It is an attached single
[`ToggleButtonGroup`](/docs/buttons/toggle-button-group), with the same
keyboard model and radio group semantics; use that component when the
selection may be empty or multiple.

- `options`: strings, numbers, or
  `{ value, label, icon, disabled, title, 'aria-label', className }` objects.
  Two options may not share the same text form (`1` and `'1'`).
- `value`, `defaultValue`, `onValueChange(value, event)`: the value has the
  type of the options and is never `null`.
- `fullWidth` fills the container with equal segments; `shape="pill"` rounds
  the ends; `size`, `tone`, `orientation` and `disabled` work as on a group.
- `name` submits the value with the form; `reset` restores the initial option.

<!-- demo: segmented-control -->

## API reference

[`SegmentedControl`](/docs/reference/buttons/button/SegmentedControl) and
`SegmentedControlProps` in
[`@salmonui/buttons/button`](/docs/reference/buttons/button).
