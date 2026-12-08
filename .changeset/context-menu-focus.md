---
'@salmonui/buttons': patch
---

A ContextMenu opened through `open` while another control has focus returns focus to that control when it closes, instead of to its target (or the page body when the target cannot take focus).
