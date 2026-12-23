---
title: Form
description: Form validation with @salmonui/inputs/form - one rule vocabulary with the Data Grid, native constraint validation, server errors and React 19 actions.
category: Components
order: 1
demos: [form-validation, form-instance, form-rules, form-server-errors, form-shared-rules, field-forms, form-state-drawer, inputs-performance]
---

Form validation is declarative: rules live on each
field's `validation` prop (or native constraint attributes), and `Form`
renders a native `<form>` that validates its fields on submit. Fields hold
their own values unless the form is asked to
[hold them](#reading-and-setting-values-from-code).

```tsx
import { useActionState } from 'react';
import { Form } from '@salmonui/inputs/form';
import { TextField } from '@salmonui/inputs/text-field';
import '@salmonui/inputs/form/styles.css';

const [state, action] = useActionState(saveUser, { errors: {} });

<Form action={action} validationErrors={state.errors}>
  <TextField name="email" label="Email" validation={{ required: true, email: true }} />
  <button type="submit">Save</button>
</Form>
```

<!-- demo: form-validation -->

Without [`layout`](#layout), `Form` lays nothing out: fields and buttons are inline boxes, so directly
inside a `Form` they sit side by side, each as wide as its content. Put a
[`Stack`](/docs/layout/stack) (a column with a gap) or a
[`Grid`](/docs/layout/grid) inside. A field directly in a vertical Stack,
directly in a Grid or in a `Grid.Item` fills the column without
`fullWidth` (a `Switch` or `Checkbox` keeps its own width); a field in
another wrapper, such as a `Stack.Item` or a horizontal Stack, and a
button that should fill the column take `fullWidth`; the
[sign-in page](/docs/layout/container#centered-card-sign-in-page) shows
the whole pattern.

## Reading and setting values from code

`useForm()` returns an instance; pass it as `form`.

```tsx
import { Form, useForm } from '@salmonui/inputs/form';

const form = useForm<Order>();

<Form form={form} initialValues={{ customer: 'Acme' }} onFinish={save}>
  <TextField name="customer" label="Customer" />
  <button type="button" onClick={() => form.setFieldValue('customer', '')}>Clear</button>
  <button type="submit">Save</button>
</Form>
```

The `Form` holds the values of its named fields when it has `form`,
`initialValues`, `onFinish`, `onFinishFailed`, `onValuesChange` or
`onFieldsChange`, or has a `name` inside a [`FormProvider`](#several-forms-formprovider).
This is decided when it mounts. Otherwise each field holds its own value
and `FormData` / `action` is the whole model. The two work together: a form
with `form` and `action` still submits its `FormData` to the action.

| Method | Does |
| --- | --- |
| `getFieldValue(name)` | The field's value |
| `getFieldsValue(names?)` | Values of the mounted fields; `true` adds stored values without a field; an array picks names |
| `setFieldValue(name, value)`, `setFieldsValue(values)` | Sets values and drops the changed fields' errors; `setFieldsValue` merges objects and replaces arrays |
| `setFields(fields)` | Sets `value`, `touched`, `errors`, `warnings` by `name` |
| `resetFields(names?)` | Back to the initial values without errors; without names, a native form reset |
| `validateFields(names?, options?)` | Resolves with the values or rejects with `FormValidationError` (`values`, `errorFields`, `outOfDate`). `validateOnly` shows no messages; `recursive` includes the fields below `names` |
| `submit()` | Submits like the submit button |
| `isFieldTouched(name)`, `isFieldsTouched(names?, all?)` | Whether the user changed them |
| `isFieldValidating(name)` | Whether async rules are running |
| `getFieldError(name)`, `getFieldWarning(name)`, `getFieldsError(names?)` | The messages shown |
| `getFieldElement(name)`, `scrollToField(name, options?)` | The control; scroll to it (`focus: true` also focuses) |

- The `set` methods are not user changes: `onValuesChange` does not fire.
- A field whose parent passes `value` keeps it. The `set` methods and
  `resetFields(names)` only offer the new value to its `onValueChange`.
- A native reset restores the initial values.

```tsx
try {
  const values = await form.validateFields(['customer']);
} catch (error) {
  if (error instanceof FormValidationError) console.log(error.errorFields);
}
```

### Callbacks and initial values

- `onFinish(values)`: a submit passed validation. Without `action` the
  native submission is prevented.
- `onFinishFailed({ values, errorFields })`: a submit failed validation.
- `onValuesChange(changed, values)`: the user changed a field.
- `onFieldsChange(changed, all)`: values or shown messages changed; each
  entry is `{ name, value, touched, validating, errors, warnings }`.
- `initialValues`: values on mount and after a reset, by name path. They win
  over a field's `defaultValue`. A later change applies on the next reset.
- `preserve={false}` drops a field's value when it unmounts. On a field it
  applies to that field and wins over the form's.

`normalize(value, previous, values)` on a field changes what the user
entered before the form stores it.

### Nested names

A `name` is a path: `address.city` is `{ address: { city } }`, `lines.0.qty`
is the `qty` of the first entry of `lines`.

```tsx
<TextField name="address.city" label="City" />
<NumberField name="lines.0.qty" label="Quantity" />
```

### Lists: FormList

`FormList` renders fields for each entry of an array. It needs a `Form` that
holds its values.

```tsx
import { ErrorList, Form, FormList } from '@salmonui/inputs/form';

<Form onFinish={save}>
  <FormList name="users" defaultValue={[{}]} validation={{ required: [true, 'Add a user.'] }}>
    {(rows, { add, remove, move }, { errors, warnings }) => (
      <Stack>
        {rows.map((row) => (
          <div key={row.key}>
            <TextField name={`${row.name}.first`} label="First name" />
            <button type="button" onClick={() => move(row.index, row.index - 1)}>Up</button>
            <button type="button" onClick={() => remove(row.index)}>Remove</button>
          </div>
        ))}
        <button type="button" onClick={() => add()}>Add user</button>
        <ErrorList errors={errors} warnings={warnings} />
      </Stack>
    )}
  </FormList>
  <button type="submit">Save</button>
</Form>
```

- Use `row.key` as the React key: it stays with the row. A row that moves
  keeps its fields' touched state, messages (server errors too) and focus.
  A row added after the server errors arrived has none.
- `add(value?, index?)`, `remove(index | indexes)`, `move(from, to)`.
- The list's `validation` runs after a row is added, removed or moved, and
  on submit.
- `defaultValue` gives the rows unless `initialValues` has them.

`ErrorList` shows `errors` and `warnings` that belong to no single control,
in the field error's look. It renders nothing without any.

### Watching values

`useWatch` returns a field's value or the result of a selector over all
values, and renders the component when that changes. Call it inside the
`Form`, or pass the instance.

```tsx
const country = useWatch('country', form);
const total = useWatch((values: Order) => values.lines?.length ?? 0, form);
```

`FormWatch` does the same for a part of the JSX. With `names` it renders only
when one of those values changes; without, on every value or message change.

```tsx
<FormWatch names={['country']}>
  {(form) => form.getFieldValue('country') === 'TW' && <TextField name="taxId" label="Tax ID" />}
</FormWatch>
```

`useFormInstance()` returns the instance of the enclosing `Form`.

<!-- demo: form-instance -->

### Several forms: FormProvider

`FormProvider` links the forms inside that have a `name`.
`onFormChange(name, { changedFields, forms })` reports field changes;
`onFormFinish(name, { values, forms })` reports a submit that passed.

```tsx
<FormProvider onFormFinish={(name, { values, forms }) => name === 'user' && forms.order?.setFieldValue('user', values)}>
  <Form name="order">...</Form>
  <Form name="user">...</Form>
</FormProvider>
```

## Layout

`layout` needs `@salmonui/inputs/form/styles.css`.

```tsx
<Form layout="horizontal" labelWidth={120} size="sm">
  <TextField name="customer" label="Customer" />
</Form>
```

- `'vertical'` and `'horizontal'` stack the fields at full width; `'inline'`
  puts them in a wrapping row.
- `'horizontal'` puts labels in a column; below 40rem it looks like
  `'vertical'`. Without `labelWidth` the column fits the longest label of
  the fields directly in the `Form` (nested fields: 8rem). `labelAlign` is
  `'end'` or `'start'`; `colon={false}` removes the colon.
- `size` and `disabled` apply to every field inside without its own.
  `disabled` does not affect `Button`.

## Field hints and feedback

`tooltip` on a field puts a hint button after the label (after the text of a
`Checkbox` or `Switch`). `hasFeedback` shows the state (valid, warning,
invalid, validating) as an icon: inside controls with an input box (text,
number, select and picker fields), beside a `Checkbox`, `Switch`, `Rating`,
`Slider`, `RadioGroup` or `CheckboxGroup`. A `Checkbox` in a group takes
`tooltip` only; the group shows the state.

```tsx
<TextField name="code" label="Code" tooltip="Printed on the badge" hasFeedback validation={{ length: 6 }} />
```

## Sections

`Form.Section` (also exported as `FormSection`) groups related fields under
a title: a `<fieldset>` named by its `<legend>` (`title`), with an optional
`description` below it that describes the group (`aria-describedby`).
The title is spaced from the fields; the space between sections and the
layout of the fields inside are yours, so put the sections in a `Stack`
like any other fields. Native fieldset attributes such as
`disabled` pass through.

```tsx
<Form>
  <Stack gap={6}>
    <Form.Section title="Contact" description="How we reach you.">
      <Stack>
        <TextField name="email" label="Email" fullWidth />
        <TextField name="phone" label="Phone" fullWidth />
      </Stack>
    </Form.Section>
    <Form.Section title="Address">
      <TextField name="street" label="Street" fullWidth />
    </Form.Section>
  </Stack>
</Form>
```

The hooks are `.salmon-form-section`, `.salmon-form-section-title`,
`.salmon-form-section-description` and `.salmon-form-section-error`
(`@salmonui/inputs/form/styles.css`).

### Section errors

`error` on `Form.Section` shows an error of the whole group, such as a
rule across its fields or a list that needs at least one entry, below the
title and description. It has the look of a field error
(`.salmon-field-error`), is announced when it appears (`role="alert"`)
and describes the group (`aria-describedby`). The check is yours: set
`error` from your state or the submit handler and clear it when the group
is valid.

```tsx
<Form.Section title="Slots" requiredMark error={slots.length ? null : 'Assign at least one slot.'}>
  <SlotList value={slots} onChange={setSlots} />
</Form.Section>
```

For an error that belongs to no field and no section (a failed save, a
rule across sections), render `FieldError` outside any field: it shows its
children in the same look with `role="alert"`, and nothing while they are
null.

```tsx
import { FieldError } from '@salmonui/inputs/form';

<FieldError>{saveError}</FieldError>
```

## Rules

`validation` takes the Data Grid `column.validation` vocabulary, compiled by
the same `compileValidationRules` from `@salmonui/core/validation`:
`required`, `min`, `max`, `range`, `minLength`,
`maxLength`, `rangeLength`, `length`, `enum`, `whitespace`, `number`, `digits`, `email`, `url`, `date`,
`dateIso`, `creditcard`, `tel`, `pattern` (a regular expression; a partial
match passes, so anchor it), `validate` and `schema` (below). Built-in rules are synchronous
and allocate nothing on success (well under 0.05 ms per field per
keystroke).

- Messages: `[argument, message]` per rule, `validation.messages`, then
  `localeText` keys shared with the Data Grid (`validationRequired`,
  `validationMin`, ...). `validationMinLength`, `validationMaxLength` and
  `validationRangeLength` also take plural forms, chosen in the field's
  locale for the last argument (`{0}`, or `{1}` of `rangeLength`).
- Custom rules: `validate(value, ctx)` returns a message, `null` / `true`
  (valid) or `false` (the `validate` message); `[fn, message]` or an array
  of functions; promises are allowed. `ctx` is `{ name, formData,
  getFieldValue, isNew: false }`, so a "must equal" rule is
  `validate: [(v, ctx) => v === ctx.formData?.get('password'), 'Passwords differ']`.
  `ctx.getFieldValue(name)` reads a form that
  [holds its values](#reading-and-setting-values-from-code).
- `dependencies: ['password']` checks the field again when `password`
  changes, once the field has been checked.
- `length` is the exact length of a text or array. `enum` lists the allowed
  values. `whitespace` refuses a text of only spaces.
- `transform(value)` changes what the rules of the field check; the stored
  value stays.
- `warn` takes rules whose messages show as warnings; they never block a
  submit.
- `validateFirst: false` shows every failing message, not only the first.
- `debounce` delays the rules after a change (ms); blur and submit run them
  at once.
- Changing a field's `validation` prop replaces its rules. Inline objects keep their compiled
  form while they are shallow-equal.
- Native attributes (`required`, `minLength`, `maxLength`, `min`, `max`,
  `step`, `pattern`, `type`) are honored and reported with the same messages.

## Schemas (Standard Schema)

A field's `validation.schema` takes any [Standard Schema](https://standardschema.dev)
(Zod 4, Valibot, ArkType, `@hy_ong/zod-kit`, ...), with no dependency added
to Salmon UI. It runs after the built-in rules pass and before `validate`,
on the field's value, and shows the first issue's message. Unlike
`validate`, it also runs on empty values: the schema decides whether a value
is optional (zod-kit's `email(true)` refuses `''`). A thrown error or
rejected promise shows the `validate` message; async schemas show
`data-validating` like async rules. The schema's output value is ignored:
rules never change the stored value.

```tsx
import { z } from 'zod';
import { email } from '@hy_ong/zod-kit';

<TextField name="email" label="Email" validation={{ required: true, schema: email(true) }} />
<TextField name="backup" label="Backup email" validation={{ schema: z.string().email().or(z.literal('')) }} />
```

Only `required` sets `aria-required` and the [required mark](#required-marks),
so pass `{ required: true, schema }` when the field should show it.

`Form schema` checks the whole form: an object schema of the named fields'
values, nested by name path (`a.b` as `{ a: { b } }`; multi-value fields as
arrays). It runs when a field
validates and on submit, where an issue blocks the submit and the first
invalid field takes focus. A run started by one field also updates the
other fields that already show their errors, even when that field's own
rules fail: changing or clearing the password shows or clears the
confirmation's mismatch at once, without running the confirmation's own
rules again. Fields the user has not reached yet stay quiet. Each issue lands
on the field its `path` names, or the nearest one above; issues without a
path or for other names show on no field but still block the submit
(`onValidate` lists them under their path, `''` without one). A field
shows its schema issue once its own rules pass, so cross-field rules need
no custom code:

```tsx
const passwords = z
  .object({ password: z.string().min(8), confirm: z.string() })
  .refine((v) => v.password === v.confirm, { message: 'Passwords differ', path: ['confirm'] });

<Form schema={passwords}>
  <TextField name="password" label="Password" type="password" />
  <TextField name="confirm" label="Confirm password" type="password" />
</Form>
```

`TextField trim` removes leading and trailing whitespace on blur and before
the form validates on submit, so the rules and the submitted data see the
trimmed value.

<!-- demo: form-rules -->

<!-- demo: form-shared-rules -->

## When errors show

`validateOn` (on `Form` or per field): `'blur'` (default) shows errors after
the first blur or a submit attempt, the `:user-invalid` model, and then
updates them on every change; `'change'` shows them while typing;
`'submit'` waits for a submit attempt. Each keystroke re-runs only
its own field's rules and re-renders that field only when its shown errors
change. When a pointer press moves focus out of a field, its errors appear
when the press ends, so the layout does not move under the pointer and the
press still clicks what it started on.

Results are written to the native input with `setCustomValidity`, so
`form.reportValidity()`, `requestSubmit()`, `input.reportValidity()` and
`:invalid` agree with what Salmon shows.

## Submitting

- `validationBehavior: 'native'` (default) blocks an invalid submit and
  focuses the first invalid field in document order; `'aria'` marks the fields and lets the submit proceed, for
  server-validated forms.
- `scrollToFirstError`: `true` or `ScrollIntoViewOptions` also scrolls to the
  first invalid field; `false` neither scrolls nor focuses.
- Async rules show `data-validating` on the field; a submit waits for them
  and then submits again or focuses the first error.
- `onBeforeValidate(event)` runs before client validation;
  `event.preventDefault()` skips it for that submit. `onValidate({ valid,
  errors })` reports the outcome keyed by field name.
- `validationErrors` (server errors keyed by `name`, for example from
  `useActionState`) show as field errors until the field's value changes;
they survive the automatic reset React performs after an
  action.
- React 19 `action`, `useFormStatus` and `useActionState` work unchanged;
with a server action the form also submits before hydration.
- A native reset restores every uncontrolled field and clears shown errors.

<!-- demo: form-server-errors -->

<!-- demo: field-forms -->

## Required marks

`Form` puts a decorative asterisk before the label of
every field inside whose control is required (`required` or
`aria-required`), including `Select`, `Combobox`, `DatePicker`,
`DateRangePicker` and `TimePicker` labels. A `validation.required` rule
sets `aria-required` on the control, so it marks the label too. A
`Slider`, `SignaturePad` or `ColorPicker` (whose roles take no
`aria-required`) carries
`data-required` on its root instead:

```tsx
<Form>
  <TextField name="customer" label="Customer" required />
  <Select name="status" label="Status" required data={statuses} />
  <TextField name="note" label="Note" />
</Form>
```

- The mark is CSS only (`@salmonui/inputs/form/styles.css`): a `::before`
  with empty alternative text in the danger text color, at the inline
  start of the label (so it moves to the right under `dir="rtl"`). It is
  never announced; screen readers hear "required" once, from the control.
- `requiredMark={false}` on a `Form` turns the marks off.
  `requiredMark={{ optional: '(optional)' }}` writes that text after the
  labels of the other fields instead.
- `requiredMark={false}` on a field opts it out under a marking `Form`.
  The rule follows the control's `required` state live, so a field that
  becomes optional loses the mark.
- Any element with `data-required-mark="true"` (a `<fieldset>`, a
  section of a page) marks the fields inside it the same way.

### Marking without validation

`requiredMark` on `Field`, `TextField`, `TextArea`, `FileUpload` or
`Form.Section` marks that one label (or section title) whether or not the
control is `required`, inside a `Form` or not. It adds no native
`required` constraint and no rule, so nothing blocks the submit: the check
is yours (a `validate` rule, the submit handler, the server). Use it when
the native constraint does not fit, for example a file upload that keeps
the file it already has, a list whose control is a button, or a field
outside a `Form`:

```tsx
<TextField name="title" label="Title" requiredMark />
<FileUpload name="photo" label="Photo" requiredMark defaultFiles={existing} />
<Form.Section title="Slots" requiredMark>
  <SlotList />
</Form.Section>
```

The asterisk stays decorative; the requirement is announced from the
control where its role takes `aria-required`:

- `TextField` and `TextArea` set `aria-required="true"` on the input, so
  screen readers announce "required" while the native validity is
  untouched.
- `Field` sets `inputProps['aria-required']`; spread it on a control whose
  role takes it (a text input, `combobox`, `listbox`, `radiogroup`).
- `FileUpload` (a button opens the picker) and `Form.Section` (a group)
  have no role that takes `aria-required`, so their mark is visual only:
  say the requirement in the `description` when it matters, and show a
  [section error](#section-errors) when it is not met.

The mark is in `@salmonui/inputs/form/styles.css`; import it also for a
field used outside a `Form`.

## Unsaved changes: useFormState

`useFormState()` from `@salmonui/inputs/form/state` tracks whether a form
differs from its initial values. It works with the native `FormData`
model: no field is controlled or registered, and the initial values are
the fields' `defaultValue`s.

```tsx
import { Form } from '@salmonui/inputs/form';
import { useFormState } from '@salmonui/inputs/form/state';

function OrderEditor({ order, onClose }) {
  const form = useFormState();
  const confirm = useConfirm();
  const requestClose = async () => {
    if (form.isDirty && !(await confirm({ title: 'Discard unsaved changes?', tone: 'danger', confirmLabel: 'Discard', cancelLabel: 'Keep editing' }))) return;
    onClose();
  };
  return (
    <Drawer open title="Edit order" onOpenChange={(open) => open || void requestClose()}>
      <Form ref={form.ref} onSubmit={save}>
        <Drawer.Body>
          <TextField name="customer" label="Customer" required defaultValue={order.customer} />
        </Drawer.Body>
        <Drawer.Footer>
          {form.isDirty ? (
            <>
              <Button variant="outline" onClick={form.reset}>Discard</Button>
              <Button type="submit">Save</Button>
            </>
          ) : (
            <Button variant="outline" onClick={requestClose}>Close</Button>
          )}
        </Drawer.Footer>
      </Form>
    </Drawer>
  );
}
```

- `ref`: attach to the form (`<Form ref={form.ref}>` or a plain
  `<form ref>`). When the form mounts, its `FormData` is the snapshot of
  initial values; a form that mounts again (a drawer opened again, a `key`
  change after a save) takes a new snapshot and starts clean.
- `isDirty`, `dirtyFields` (the names that differ, in form order) and
  `isFieldDirty(name)`. A field is dirty when its submitted values differ
  from the snapshot, so changing a value back makes it clean again; an
  unchecked checkbox and a disabled field submit nothing, so checking one
  or enabling a field with a value makes it dirty. Files compare by name,
  size and date.
- `reset()` calls `form.reset()`: native controls and every Salmon field
  return to their `defaultValue`, shown errors clear, and the state is
  clean. A controlled field whose value the parent holds stays dirty until
  the parent resets it.
- The hook listens to `input` and `change` events on the form and observes
  its controls, so the hidden inputs and options of custom-drawn fields
  (Select, NumberField, ColorPicker, ...) count too. One `FormData` read
  per change; the form's fields do not re-render, only the component that
  calls the hook, and only when the set of dirty names changes.
- Fields outside the `<form>` element (a `form="id"` attribute) are not
  tracked. On the server the state is clean.
- Its own subpath, so `@salmonui/inputs/form` does not grow for apps that
  do not use it.

<!-- demo: form-state-drawer -->

## Performance

Every Inputs subpath has a gating JavaScript and stylesheet row in
`npm run bundle:check`. A keystroke re-renders only the edited field, and
dragging a Slider or drawing a signature causes no React render.

<!-- demo: inputs-performance -->

## Error placement

Every field renders its error below the control with the id its
`aria-errormessage` points at; `errorMessage` replaces the text or receives
`{ errors }`. For a custom layout, render `FieldError` yourself in
a [`Field`](/docs/inputs/field) with `errorPlacement="manual"`. Errors of a
group or of the whole form go in `Form.Section error` or a `FieldError`
outside any field ([Section errors](#section-errors)).

## SSR

`Form` renders a native `<form noValidate>` with the same markup on the
server and the client. Before hydration a submit is a plain native submit
(a server action still runs); the Salmon rules run once the page is
hydrated.

## Design notes

- there are no state class options; state classes would
  duplicate ARIA state, so state is `[data-invalid]` and
  `[aria-invalid="true"]`. Style invalid fields with `[data-invalid]`.
- there is no skip list; a class-based skip list couples markup
  and validation. Fields without rules are not validated and disabled
  fields are skipped natively. Omit `validation` or set `disabled`.

## API

| `Form` prop | Type | Default |
| --- | --- | --- |
| `form` | instance of `useForm()` | |
| `initialValues` | values by name path | |
| `preserve` | `boolean` | `true` |
| `onFinish` | `(values) => void` | |
| `onFinishFailed` | `({ values, errorFields }) => void` | |
| `onValuesChange` | `(changed, values) => void` | |
| `onFieldsChange` | `(changed, all) => void` | |
| `layout` | `'horizontal' \| 'vertical' \| 'inline'` | |
| `labelWidth` | `number \| string` | longest label |
| `labelAlign` | `'start' \| 'end'` | `'end'` |
| `colon` | `boolean` | `true` |
| `size` | `'sm' \| 'md' \| 'lg'` | |
| `disabled` | `boolean` | |
| `scrollToFirstError` | `boolean \| ScrollIntoViewOptions & { focus? }` | focus only |
| `validationBehavior` | `'native' \| 'aria'` | `'native'` |
| `validateOn` | `'blur' \| 'change' \| 'submit'` | `'blur'` |
| `validationErrors` | `Record<string, string \| string[]>` | |
| `onBeforeValidate` | `(event: { form, preventDefault() }) => void` | |
| `onValidate` | `({ valid, errors }) => void` | |
| `requiredMark` | `boolean \| { optional: string }` | `true` |
| `schema` | Standard Schema of the values | |
| `action`, `onSubmit`, `onReset`, native form props | | |

| `Form.Section` prop | Type | Default |
| --- | --- | --- |
| `title` | `ReactNode` (the `<legend>`) | |
| `description` | `ReactNode` | |
| `requiredMark` | `boolean`: marks the title ([without validation](#marking-without-validation)) | `false` |
| `error` | `ReactNode`: an error of the whole group ([Section errors](#section-errors)) | |
| `children`, `ref` (the `<fieldset>`), native fieldset props | | |

| Component | Props |
| --- | --- |
| `FormList` | `name`, `defaultValue`, `validation`, `children(rows, { add, remove, move }, { errors, warnings })` |
| `FormWatch` | `names`, `form`, `children(form)` |
| `FormProvider` | `onFormChange`, `onFormFinish`, `children` |
| `ErrorList` | `errors`, `warnings`, `className`, `style` |

`ref` is the `<form>`. Salmon sets `noValidate` so the browser's own bubbles
stay off; pass `noValidate={false}` to get them back.

`Field`, `FieldError`, `FieldDescription` and the shared field props are
documented on [Field](/docs/inputs/field). Full signatures:
[`@salmonui/inputs/form` API reference](/docs/reference/inputs/form).
