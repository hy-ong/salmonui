---
"@salmonui/core": patch
---

A `required` rule now refuses a string of only whitespace, as it refuses
`''`, in forms, fields, the Data Grid and InlineEdit. Such a string also
counts as empty for the other rules: an optional field holding only
spaces passes without running `email`, `minLength` and the like.
