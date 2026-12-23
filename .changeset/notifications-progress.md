---
'@salmonui/notifications': minor
---

Progress labels, statuses and shapes.

- **Breaking:** `Progress` shows its percent label by default (`label={false}` hides it) and takes the success color at `max` unless `status`, `tone` or `color` is set. `Meter` is unchanged.
- **Breaking:** with `segments`, the fill covers whole segments, rounded by `segmentRounding` (`Math.round` by default). The label and ARIA values stay exact.
- `status`, `color` and `trackColor`, `shape="dashboard"`, a `success` part, `lineCap`, `segmentGap`, `labelPlacement` and `labelAlign`.
