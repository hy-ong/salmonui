---
'@salmonui/notifications': patch
---

Toast timers follow changes: dismissing a waiting toast updates the queue, toasts sent back to waiting stop counting down, and adding or removing actions restarts the timer. Custom toast content is announced. A round `Progress` at 0 draws no dot, and `tone="neutral"` on `Badge` looks like the default.
