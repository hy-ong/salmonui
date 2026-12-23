'use client';

import { Button } from '@salmonui/buttons/button';
import { Select } from '@salmonui/dropdowns/select';
import { Checkbox } from '@salmonui/inputs/checkbox';
import { ErrorList, Form, FormList, FormValidationError, useForm, useWatch } from '@salmonui/inputs/form';
import { TextField } from '@salmonui/inputs/text-field';
import { EventLog, useEventLog } from '../../components/demo-kit';

interface Meeting {
  title: string;
  room: string | null;
  online: boolean;
  link?: string;
  guests: { email: string }[];
}

const ROOMS = ['Maple', 'Cedar', 'Willow'];
const INITIAL: Meeting = { title: '', room: 'Maple', online: false, guests: [{ email: 'ada@example.com' }, { email: '' }] };

// Values read and set through the instance, rows that move with their state
// and a field shown by a watched value.
export default function FormInstanceDemo() {
  const form = useForm<Meeting>();
  const online = useWatch('online', form);
  const summary = useWatch((values: Meeting) => `${values.title || 'Untitled'}, ${values.room ?? 'no room'}, ${values.guests?.length ?? 0} guests`, form);
  const [log, push] = useEventLog(8);
  const check = async () => {
    try {
      push(`valid: ${JSON.stringify(await form.validateFields())}`);
    } catch (error) {
      if (error instanceof FormValidationError) push(`invalid: ${error.errorFields.map((field) => field.name).join(', ')}`);
    }
  };
  return (
    <>
      <Form
        form={form}
        initialValues={INITIAL}
        layout="horizontal"
        labelWidth={120}
        aria-label="Meeting"
        style={{ maxInlineSize: 640 }}
        onValuesChange={(changed) => push(`onValuesChange ${JSON.stringify(changed)}`)}
        onFinish={(values) => push(`onFinish ${JSON.stringify(values)}`)}
        onFinishFailed={({ errorFields }) => push(`onFinishFailed ${errorFields.map((field) => field.name).join(', ')}`)}
      >
        <TextField name="title" label="Title" validation={{ required: true }} />
        <Select name="room" label="Room" data={ROOMS} />
        <Checkbox name="online">Online</Checkbox>
        {online ? <TextField name="link" label="Meeting link" preserve={false} validation={{ required: true, url: true }} /> : null}
        <FormList name="guests" validation={{ required: [true, 'Add a guest.'] }}>
          {(rows, { add, remove, move }, { errors }) => (
            <div style={{ display: 'grid', gap: 12 }}>
              {rows.map((row) => (
                <div key={row.key} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 8 }}>
                  <div style={{ flex: '1 1 260px' }}>
                    <TextField name={`${row.name}.email`} label={`Guest ${row.index + 1}`} validation={{ required: true, email: true }} />
                  </div>
                  <Button type="button" variant="outline" disabled={row.index === 0} onClick={() => move(row.index, row.index - 1)} aria-label={`Move guest ${row.index + 1} up`}>
                    Up
                  </Button>
                  <Button type="button" variant="outline" disabled={row.index === rows.length - 1} onClick={() => move(row.index, row.index + 1)} aria-label={`Move guest ${row.index + 1} down`}>
                    Down
                  </Button>
                  <Button type="button" variant="outline" onClick={() => remove(row.index)} aria-label={`Remove guest ${row.index + 1}`}>
                    Remove
                  </Button>
                </div>
              ))}
              <ErrorList errors={errors} />
              <div>
                <Button type="button" variant="outline" onClick={() => add({ email: '' })}>
                  Add guest
                </Button>
              </div>
            </div>
          )}
        </FormList>
        <output>{summary}</output>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Button type="submit" tone="primary">
            Save
          </Button>
          <Button type="button" variant="outline" onClick={() => void check()}>
            Check
          </Button>
          <Button type="button" variant="outline" onClick={() => form.setFieldsValue({ title: 'Release review', room: 'Cedar', guests: [{ email: 'ada@example.com' }, { email: 'bob@example.com' }] })}>
            Fill in
          </Button>
          <Button type="button" variant="outline" onClick={() => form.resetFields()}>
            Reset
          </Button>
        </div>
      </Form>
      <EventLog entries={log} label="Form events" />
    </>
  );
}
