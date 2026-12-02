---
"@salmonui/core": patch
"@salmonui/inputs": patch
"@salmonui/data-grid": patch
"@salmonui/editors": patch
"@salmonui/query-builder": patch
---

Validation rules take `schema`: any Standard Schema (Zod 4, Valibot,
ArkType, `@hy_ong/zod-kit`, ...), with no dependency added. It runs after
the built-in rules pass and before `validate`, also on empty values, and
shows the first issue's message; async schemas are awaited. Form fields,
Data Grid columns and `InlineEdit` run it; QueryBuilder uses a schema's
synchronous result. `required` still drives the required mark. `Form`
takes `schema` too, checking `{ [name]: value }` of its fields and showing
each issue on the field its path names, for cross-field rules such as a
password confirmation. `TextField` and `TextArea` take `trim`, which
removes leading and trailing whitespace on blur and before a form submit
validates (`onValueChange` reason `'trim'`).
