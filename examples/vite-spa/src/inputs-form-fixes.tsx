// Form fields section of examples/vite-spa/inputs.html
// (tests/browser/inputs-form.spec.ts, "Form fields beyond TextField"):
//   form-fields  fields and custom controls inside Form, one form per case
import { Field, Form } from '@salmonui/inputs/form';
import { Section, submitTo } from './inputs-shared.tsx';

export function FormFixesSection() {
  return (
    <Section id="form-fields" title="Form fields">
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
