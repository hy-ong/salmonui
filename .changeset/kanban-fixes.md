---
'@salmonui/kanban': patch
---

Kanban: drop rules check every selected card and apply to keyboard moves, touch drags reorder columns, WIP limits are announced for the cards that enter or leave a column, and a card moved between boards is kept. The editor keeps a value without a matching option instead of saving the first option, and it resets between openings. Virtual cells update when the board is resized or `cardHeight` changes.
