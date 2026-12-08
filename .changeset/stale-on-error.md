---
'@salmonui/data-grid': patch
---

A failed read no longer clears rows that already loaded. When a refresh, a poll, or a page or sort change fails, the last rows and the total stay on screen in muted text, and the error shows in a one-row bar at the bottom of the grid (above any footer rows) with its Retry button; `renderError` receives `stale: true` there so it can render compact content. Screen readers hear that failure politely instead of being interrupted. When the first read fails, the error still stands in for the rows.
