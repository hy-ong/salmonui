---
title: Section
description: A server-component titled section of a page or a dialog that is not a form, with a heading title and a description.
category: Containers
order: 9
demos: [layout-section]
---

`Section` is a titled part of a page or a dialog: a `<section>` with a
heading title, an optional description and its children. It lives in `@salmonui/layout/section` with its own
stylesheet and renders in React Server Components; section attributes and
`ref` go to the `<section>`.

It looks like [`Form.Section`](/docs/inputs/form) but is not a form part:
`Form.Section` is a `<fieldset>` that groups fields, `Section` groups
anything else (payment details, a list of status lights). It does not lay
its children out and does not space itself from the sections next to it:
put the sections in a Stack or a Grid, and their children too.

```tsx
import { Section } from '@salmonui/layout/section';
import { Stack } from '@salmonui/layout/stack';
import '@salmonui/layout/section/styles.css';
import '@salmonui/layout/stack/styles.css';

export function Payment() {
  return (
    <Stack gap={6}>
      <Section title="Payment" description="Charged when the locker closes.">
        <Stack gap={2}>
          <span>Card ending 4242</span>
          <span>NT$ 120</span>
        </Stack>
      </Section>
      <Section title="Status lights">…</Section>
    </Stack>
  );
}
```

<!-- demo: layout-section -->

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `title` | `ReactNode`, a heading | none |
| `description` | `ReactNode`, a paragraph below the title | none |
| `level` | `1` to `6`, the title's heading level | `3` |

Titles are `<h3>` by default, as `CardTitle`; set `level` to fit the
page's heading outline (`level={2}` for a section right under the page's
`<h1>`). The size does not change with the level.

## Accessibility

The title names the section, so it is a `region` landmark with that name.
With an `id` on the Section, the heading gets the id `<id>-title` and the
section points at it with `aria-labelledby`. Without an `id`, a string or
number title becomes the section's `aria-label` (Section renders on the
server without hooks, so it does not generate ids); give a title that is
other markup an `id`. An `aria-label` or `aria-labelledby` you pass wins
over both.

## Styling

Classes are `.salmon-section`, `.salmon-section-title` and
`.salmon-section-description`. The values match `Form.Section`: the title
is the large size in the semibold weight, the description the small size
in the secondary text color. The space between sections comes from the
Stack or Grid around them.

API reference: [`@salmonui/layout/section`](/docs/reference/layout/section).
