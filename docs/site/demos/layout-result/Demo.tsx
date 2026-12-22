'use client';

import { useState } from 'react';
import { Button, ToggleButton, ToggleButtonGroup } from '@salmonui/buttons/button';
import { Result, type ResultStatus } from '@salmonui/layout/result';

const statuses = ['success', 'error', 'info', 'warning', '404', '403', '500'] as const;

export default function LayoutResultDemo() {
  const [status, setStatus] = useState<ResultStatus>('success');
  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'center' }}>
      <ToggleButtonGroup aria-label="Status" disallowEmpty value={String(status)} onValueChange={(value) => setStatus(value as ResultStatus)}>
        {statuses.map((value) => (
          <ToggleButton key={value} value={value}>
            {value}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      <Result
        status={status}
        action={
          <>
            <Button tone="primary">Back home</Button>
            <Button variant="outline">Try again</Button>
          </>
        }
      >
        {status === 'error' ? 'The payment was declined. Check the card details and submit again.' : null}
      </Result>
    </div>
  );
}
