---
'@salmonui/layout': minor
---

Add `Section` (`@salmonui/layout/section`), a server component: a titled part of a page that is not a form, rendered as a `<section>` with a heading `title` (`<h3>` by default, `level` to change it) and an optional `description`. The title names the section (`aria-labelledby` the heading when the Section has an `id`, otherwise a string title as `aria-label`; an `aria-label` or `aria-labelledby` passed in wins). It looks like `Form.Section`; like it, it adds no space between sections and does not lay the children out (put them in a `Stack` or a `Grid`).
