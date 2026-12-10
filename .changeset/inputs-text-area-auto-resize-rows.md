---
'@salmonui/inputs': patch
---

`TextArea` with `autoResize` keeps `rows` as its minimum height: `field-sizing: content` ignored the attribute, so `autoResize rows={4}` was about one line tall. It now starts `rows` lines tall and grows from there (never above `maxRows`). Without `rows` nothing changes.
