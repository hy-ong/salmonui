---
title: Icon
description: A wrapper that sizes, spins, rotates and names your own SVG icons.
category: Components
order: 90
demos: [icon]
---

```tsx
import { Icon } from '@salmonui/buttons/icon';
import '@salmonui/buttons/icon/styles.css';

<Icon label="Search">
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="7" cy="7" r="4" />
    <path d="M10 10l4 4" />
  </svg>
</Icon>;
```

`Icon` wraps one SVG, passed as `children` or as a `component`; no icon set is
included. It takes the surrounding text color and font size.

- `component`: an SVG component. `children` wins over it.
- `size`: a number in pixels or a CSS length.
- `spin` and `rotate` (degrees) can be combined.
- `label` names the icon (`role="img"`); without it the icon is hidden from
  assistive technology.

<!-- demo: icon -->

## API reference

[`Icon`](/docs/reference/buttons/icon/Icon) and `IconProps` in
[`@salmonui/buttons/icon`](/docs/reference/buttons/icon).
