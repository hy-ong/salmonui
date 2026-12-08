---
'@salmonui/calendars': patch
---

The full-screen picker sheet (`popupMode="modal"`) now focuses the selected day when it opens, also in production builds, and closing it returns focus to the field or its trigger instead of leaving it on the page body.
