---
'@salmonui/notifications': minor
---

Global toast queue.

- **Breaking:** a `Toaster` without a `queue` renders the global `toast` queue instead of one of its own. Give a second `Toaster` a queue from `createToastQueue()`.
- `toast.open()`, `toast.success()` and the other shorthands work from any client code and return a handle with a `closed` promise.
- Toasts take an `id`, a loading state, a `placement`, a `variant` and `pauseOnHover`. `Toaster` takes `offset`, `stack`, `overflow` and `pauseOnHover`.
