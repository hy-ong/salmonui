// Form fields section of examples/vite-spa/inputs.html
// (tests/browser/inputs-form.spec.ts, "Form fields beyond TextField"):
//   form-fields  fields and custom controls inside Form, one form per case
import { useState, type ReactNode } from 'react';
import { ToggleButton, ToggleButtonGroup } from '@salmonui/buttons/button';
import { Tag, TagGroup } from '@salmonui/buttons/tag-group';
import { DatePicker } from '@salmonui/calendars/date-picker';
import { DateRangePicker } from '@salmonui/calendars/date-range-picker';
import { TimePicker } from '@salmonui/calendars/time-picker';
import { Combobox } from '@salmonui/dropdowns/combobox';
import { Listbox } from '@salmonui/dropdowns/listbox';
import { MarkdownEditor } from '@salmonui/editors/markdown-editor';
import { Select } from '@salmonui/dropdowns/select';
import { Checkbox, CheckboxGroup } from '@salmonui/inputs/checkbox';
import { ColorPicker } from '@salmonui/inputs/color-picker';
import { Field, Form, FormList, FormWatch } from '@salmonui/inputs/form';
import { MaskedField } from '@salmonui/inputs/masked-field';
import { NumberField } from '@salmonui/inputs/number-field';
import { OtpField } from '@salmonui/inputs/otp-field';
import { Radio, RadioGroup } from '@salmonui/inputs/radio-group';
import { Rating } from '@salmonui/inputs/rating';
import { SignaturePad } from '@salmonui/inputs/signature-pad';
import { Slider } from '@salmonui/inputs/slider';
import { TextField } from '@salmonui/inputs/text-field';
import { QueryBuilder, type QueryGroup } from '@salmonui/query-builder';
import { log, Section, submitTo } from './inputs-shared.tsx';
import '@salmonui/calendars/date-picker/styles.css';
import '@salmonui/calendars/date-range-picker/styles.css';
import '@salmonui/calendars/time-picker/styles.css';
import '@salmonui/dropdowns/combobox/styles.css';
import '@salmonui/dropdowns/listbox/styles.css';
import '@salmonui/dropdowns/select/styles.css';
import '@salmonui/buttons/tag-group/styles.css';
import '@salmonui/editors/markdown-editor/styles.css';

function ControlledDraft() {
  const [value, setValue] = useState('');
  return (
    <>
      <TextField id="ff-draft" name="draft" label="Draft" value={value} onValueChange={(v, d) => (log({ kind: 'draft', value: v, reason: d.reason }), setValue(v))} />
      <output id="ff-draft-out">{value}</output>
    </>
  );
}

/** A controlled field that logs every proposal (`kind: 'ctl'`) and keeps it. */
function Controlled<V>({ id, initial, children }: { id: string; initial: V; children: (value: V, set: (next: V, details?: { readonly reason?: string }) => void) => ReactNode }) {
  const [value, setValue] = useState(initial);
  return <>{children(value, (next, details) => (log({ kind: 'ctl', id, reason: details?.reason }), setValue(next)))}</>;
}

const FRUITS = ['apple', 'kiwi', 'lemon'];

function PressCounter() {
  const [count, setCount] = useState(0);
  return (
    <button type="button" id="ff-press" onClick={() => setCount((c) => c + 1)} data-count={count}>
      Pressed {count}
    </button>
  );
}

const PEOPLE = { people: [{ first: 'Ada' }, { first: 'Bob' }], kept: 'a', dropped: 'b' };
const TAKEN = { 'people.0.first': 'Taken' };

/** A row added where a server error points. */
function AddedRow() {
  const [shown, setShown] = useState(true);
  return (
    <Form id="ff-added-form" initialValues={PEOPLE} validationErrors={TAKEN}>
      <FormList name="people">
        {(rows, { add }) => (
          <>
            {shown ? rows.map((row) => <TextField key={row.key} name={`${row.name}.first`} label={`Guest ${row.index}`} />) : null}
            <button type="button" id="ff-added-add" onClick={() => add({ first: 'New' }, 0)}>
              Add first
            </button>
          </>
        )}
      </FormList>
      <button type="button" id="ff-added-toggle" onClick={() => setShown(!shown)}>
        Toggle
      </button>
    </Form>
  );
}

/** Rows that move with their state, and fields with their own `preserve`. */
function Rows() {
  const [shown, setShown] = useState(true);
  return (
    <Form id="ff-rows-form" initialValues={PEOPLE} validationErrors={TAKEN}>
      <FormList name="people">
        {(rows, { move }) =>
          rows.map((row) => (
            <div key={row.key}>
              <TextField name={`${row.name}.first`} label={`Person ${row.index}`} />
              <button type="button" onClick={() => move(row.index, 1 - row.index)}>
                Move {row.index}
              </button>
            </div>
          ))
        }
      </FormList>
      {shown ? (
        <>
          <TextField name="kept" label="Kept" />
          <TextField name="dropped" label="Dropped" preserve={false} />
        </>
      ) : null}
      <button type="button" id="ff-rows-hide" onClick={() => setShown(false)}>
        Hide
      </button>
      <FormWatch>{(form) => <output id="ff-rows-out">{JSON.stringify([form.isFieldTouched('people.0.first'), form.isFieldTouched('people.1.first'), form.getFieldsValue(true)])}</output>}</FormWatch>
    </Form>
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
      <Form id="ff-reset-form" onSubmit={submitTo('ff-reset')}>
        <Controlled id="masked" initial="123">{(v, set) => <MaskedField name="masked" label="Masked" mask="000" value={v} onValueChange={set} />}</Controlled>
        <Controlled id="number" initial={5 as number | null}>{(v, set) => <NumberField name="number" label="Number" value={v} onValueChange={set} />}</Controlled>
        <Controlled id="otp" initial="1234">{(v, set) => <OtpField name="otp" label="Code" length={4} value={v} onValueChange={set} />}</Controlled>
        <Controlled id="check" initial={true}>{(v, set) => <Checkbox name="check" value="on" checked={v} onCheckedChange={set}>Check</Checkbox>}</Controlled>
        <Controlled id="group" initial={['a'] as readonly string[]}>
          {(v, set) => (
            <CheckboxGroup name="group" label="Group" value={v} onValueChange={set}>
              <Checkbox value="a">A</Checkbox>
              <Checkbox value="b">B</Checkbox>
            </CheckboxGroup>
          )}
        </Controlled>
        <Controlled id="radio" initial={'b' as string | null}>
          {(v, set) => (
            <RadioGroup name="radio" label="Radio" value={v} onValueChange={set}>
              <Radio value="a">A</Radio>
              <Radio value="b">B</Radio>
            </RadioGroup>
          )}
        </Controlled>
        <Controlled id="rating" initial={3}>{(v, set) => <Rating name="rating" label="Rating" value={v} onValueChange={set} />}</Controlled>
        <Controlled id="color" initial={'#ff0000' as string | null}>{(v, set) => <ColorPicker name="color" aria-label="Color" value={v} onValueChange={set} />}</Controlled>
        <Controlled id="select" initial={'kiwi' as string | null}>{(v, set) => <Select name="select" label="Select" data={FRUITS} value={v} onValueChange={(next, e) => set(next as string | null, e)} />}</Controlled>
        <Controlled id="multi" initial={['kiwi', 'lemon'] as readonly string[]}>{(v, set) => <Select name="multi" label="Multi" multiple data={FRUITS} value={v} onValueChange={(next, e) => set(next as readonly string[], e)} />}</Controlled>
        <Controlled id="combo" initial={'lemon' as string | null}>{(v, set) => <Combobox name="combo" label="Combo" data={FRUITS} value={v} onValueChange={(next, e) => set(next as string | null, e)} />}</Controlled>
        <Controlled id="listbox" initial={'apple' as string | null}>{(v, set) => <Listbox name="listbox" aria-label="Listbox" data={FRUITS} value={v} onValueChange={(next, e) => set(next as string | null, e)} />}</Controlled>
        <Controlled id="sign" initial={null as string | null}>{(v, set) => <SignaturePad name="sign" label="Signature" value={v} onValueChange={set} />}</Controlled>
        <Controlled id="slider" initial={40}>{(v, set) => <Slider name="slider" label="Slider" value={v} onValueChange={set} />}</Controlled>
        <Controlled id="toggle" initial={true}>{(v, set) => <ToggleButton name="toggle" value="on" pressed={v} onPressedChange={set}>Bold</ToggleButton>}</Controlled>
        <Controlled id="toggles" initial={'right' as string | null}>
          {(v, set) => (
            <ToggleButtonGroup aria-label="Align" name="toggles" value={v} onValueChange={(next, e) => set(next as string | null, e)}>
              <ToggleButton value="left">Left</ToggleButton>
              <ToggleButton value="right">Right</ToggleButton>
            </ToggleButtonGroup>
          )}
        </Controlled>
        <Controlled id="tags" initial={['m'] as readonly string[]}>
          {(v, set) => (
            <TagGroup aria-label="Size" selectionMode="single" name="tags" value={v} onValueChange={set}>
              <Tag value="s">Small</Tag>
              <Tag value="m">Medium</Tag>
            </TagGroup>
          )}
        </Controlled>
        <Controlled id="markdown" initial="Hello">{(v, set) => <MarkdownEditor name="markdown" aria-label="Notes" value={v} onValueChange={set} />}</Controlled>
        <Controlled id="query" initial={{ logic: 'and', filters: [{ id: 'r1', field: 'name', operator: 'equal', value: 'Ada' }] } as QueryGroup}>
          {(v, set) => <QueryBuilder name="query" aria-label="Query" fields={[{ field: 'name', label: 'Name' }]} value={v} onValueChange={set} />}
        </Controlled>
        <Controlled id="date" initial={'2026-01-02' as unknown}>{(v, set) => <DatePicker name="date" label="Date" value={v as string} onValueChange={(next, d) => set(next, d)} />}</Controlled>
        <Controlled id="time" initial={'08:15' as unknown}>{(v, set) => <TimePicker name="time" label="Time" value={v as string} onValueChange={(next, d) => set(next, d)} />}</Controlled>
        <Controlled id="range" initial={{ start: '2026-01-02', end: '2026-01-05' } as unknown}>{(v, set) => <DateRangePicker name="range" label="Range" value={v as { start: string; end: string }} onValueChange={(next, d) => set(next, d)} />}</Controlled>
        <button type="submit" id="ff-reset-submit">
          Save
        </button>
        <button type="reset" id="ff-reset-reset">
          Reset
        </button>
      </Form>
      <Form id="ff-mark-form" requiredMark onSubmit={submitTo('ff-mark')}>
        <Rating id="ff-mark-rating" name="stars" label="Stars" validation={{ required: true }} />
        <Slider id="ff-mark-slider" name="level" label="Level" validation={{ required: true }} />
        <SignaturePad id="ff-mark-sign" name="sign" label="Sign" validation={{ required: true }} />
        <DatePicker id="ff-mark-date" name="date" label="Date" required />
        <DateRangePicker id="ff-mark-range" name="range" label="Range" validation={{ required: true }} />
        <TimePicker id="ff-mark-time" name="time" label="Time" validation={{ required: true }} />
      </Form>
      <Form id="ff-blur-form" onSubmit={submitTo('ff-blur')} style={{ display: 'grid', justifyItems: 'start' }}>
        <TextField id="ff-blur" name="blur" label="Blur" validation={{ required: true }} />
        <PressCounter />
      </Form>
      <Form id="ff-server-form" validationErrors={{ parent: 'Pick another parent.' }}>
        <Select id="ff-server-select" name="parent" label="Parent" data={FRUITS} />
      </Form>
      <Rows />
      <AddedRow />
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
