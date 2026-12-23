---
'@salmonui/gantt': patch
---

Gantt fixes.

- Editing a start, end or duration no longer collapses the task to one day. A drop on the same dates puts the bar back, and split tasks and milestones convert and move correctly.
- `onDataChange` receives split, milestone, mode, unit, link and assignment changes, undo and redo restore every data field, and deleting a task removes its links.
- A link that closes a cycle is rejected without events. A day picked as the end includes that day.
- Shortcuts in the grid pane run once, F6 reaches the chart pane, a read-only Gantt disables the editing menu items, and multi-day header cells no longer shift while scrolling.
