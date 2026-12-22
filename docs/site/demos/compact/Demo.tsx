'use client';

import { Button } from '@salmonui/buttons/button';
import { Select } from '@salmonui/dropdowns/select';
import { NumberField } from '@salmonui/inputs/number-field';
import { TextField } from '@salmonui/inputs/text-field';
import { Compact } from '@salmonui/layout/compact';
import { Stack } from '@salmonui/layout/stack';

const units = ['kg', 'g', 'lb'];

export default function CompactDemo() {
  return (
    <Stack style={{ maxInlineSize: 420 }}>
      <Compact fullWidth aria-label="Website">
        <Compact.Addon>https://</Compact.Addon>
        <TextField aria-label="Domain" defaultValue="example.com" />
        <Button>Check</Button>
      </Compact>
      <Compact aria-label="Weight">
        <NumberField aria-label="Amount" defaultValue={12} />
        <Select aria-label="Unit" data={units} defaultValue="kg" />
      </Compact>
    </Stack>
  );
}
