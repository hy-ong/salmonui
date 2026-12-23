---
'@salmonui/inputs': minor
'@salmonui/locales': minor
---

FileUpload lists, previews and preparation.

- **Breaking:** with `multiple` and `maxFiles={1}` a new file replaces the current one instead of being marked `tooMany`.
- `listType`, `createThumbnail`, `onPreview`, `downloadable`, `onDownload`, `pasteable`, `openOnClick`, `showTrigger`, and `url` and `thumbnailUrl` on entries.
- `prepareFile` changes or rejects a file before it is queued; the file is listed as `preparing` meanwhile.
