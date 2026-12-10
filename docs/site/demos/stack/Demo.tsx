import { Button } from '@salmonui/buttons/button';
import { TextField } from '@salmonui/inputs/text-field';
import { Stack } from '@salmonui/layout/stack';

export default function StackDemo() {
  return (
    <Stack style={{ maxInlineSize: 360 }}>
      <TextField label="Name" />
      <TextField label="Email" type="email" />
      <Stack direction="horizontal" justify="end">
        <Button variant="outline">Cancel</Button>
        <Button tone="primary">Save</Button>
      </Stack>
    </Stack>
  );
}
