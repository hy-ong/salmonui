// Form fields section of examples/vite-spa/inputs.html
// (tests/browser/inputs-form.spec.ts, "Form fields beyond TextField"):
//   form-fields  fields and custom controls inside Form, one form per case
import { useState } from 'react';
import { DatePicker } from '@salmonui/calendars/date-picker';
import { Field, Form } from '@salmonui/inputs/form';
import { TextField } from '@salmonui/inputs/text-field';
import { log, Section, submitTo } from './inputs-shared.tsx';
import '@salmonui/calendars/date-picker/styles.css';

function ControlledDraft() {
  const [value, setValue] = useState('');
  return (
    <>
      <TextField id="ff-draft" name="draft" label="Draft" value={value} onValueChange={(v, d) => (log({ kind: 'draft', value: v, reason: d.reason }), setValue(v))} />
      <output id="ff-draft-out">{value}</output>
    </>
  );
}

function PressCounter() {
  const [count, setCount] = useState(0);
  return (
    <button type="button" id="ff-press" onClick={() => setCount((c) => c + 1)} data-count={count}>
      Pressed {count}
    </button>
  );
}

export function FormFixesSection() {
  return (
    <Section id="form-fields" title="Form fields">
      <Form id="ff-form" requiredMark onSubmit={submitTo('ff')} onValidate={(r) => log({ kind: 'ff-validate', valid: r.valid, names: Object.keys(r.errors) })}>
        <TextField id="ff-name" name="name" label="Name" validation={{ required: true }} />
        <DatePicker id="ff-date" name="day" label="Day" validation={{ required: true }} />
        <ControlledDraft />
        <button type="submit" id="ff-submit">
          Save
        </button>
        <button type="reset" id="ff-reset">
          Reset
        </button>
      </Form>
      <Form id="ff-blur-form" onSubmit={submitTo('ff-blur')} style={{ display: 'grid', justifyItems: 'start' }}>
        <TextField id="ff-blur" name="blur" label="Blur" validation={{ required: true }} />
        <PressCounter />
      </Form>
      <Form id="ff-custom-form" onSubmit={submitTo('ff-custom')}>
        <Field id="ff-custom" name="custom" label="Custom" value="x" validation={{ validate: [() => false, 'Custom error'] }}>
          {(f) => <div {...f.inputProps} ref={f.inputProps.ref as never} tabIndex={-1} role="group" />}
        </Field>
        <button type="submit" id="ff-custom-submit">
          Check
        </button>
      </Form>
    </Section>
  );
}
