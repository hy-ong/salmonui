---
"@salmonui/query-builder": patch
---

QueryBuilder now runs a field's async `schema` and custom `validate` functions: the rule shows their error when they answer, the form submit waits for them, and the new `api.validateAsync()` resolves with the full verdict (`api.validate()` keeps returning the synchronous one).
