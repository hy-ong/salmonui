---
'@salmonui/query-builder': patch
---

QueryBuilder: pointer drops respect locked groups, and pointer and keyboard moves respect `maxGroups`. A field's `defaultValue` takes the shape of the operator, validation focuses the invalid editor, and a prevented change no longer moves the focus later. The builder uses the form named by `form` and posts nothing while disabled. SQL Server `LIKE` patterns escape `[`, and Mongo patterns that end in a backslash round-trip.
