---
"@salmonui/inputs": patch
---

`Form schema` keeps cross-field errors current. A schema run started by
one field now also updates the schema error of every other field that
already shows its errors, also when the changed field's own rules fail,
so changing or clearing the password shows or clears the
confirmation's "must match" at once instead of keeping a stale error until
that field validates again. The other fields' own rules do not run again,
and fields the user has not reached yet stay quiet.
