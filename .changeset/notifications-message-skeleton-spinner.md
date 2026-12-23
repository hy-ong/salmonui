---
'@salmonui/notifications': minor
---

Message, Skeleton and Spinner additions.

- `Message` (also exported as `Alert`): `dismissible`, a full-width `banner`, and `MessageErrorBoundary`, which shows a message for a render error.
- `Skeleton` composes `avatar`, `title` and `paragraph` placeholders. **Breaking:** `title` is therefore `boolean` or `{ width }`, no longer the HTML attribute. New: `SkeletonAvatar`, `SkeletonButton` and `SkeletonInput`.
- `Spinner`: a delay, a full-screen mode, a percentage and a default indicator for the app.
