'use client';

import { useState } from 'react';
import { SegmentedControl } from '@salmonui/buttons/button';

const icon = (d: string) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
    <path d={d} />
  </svg>
);

export default function SegmentedControlDemo() {
  const [days, setDays] = useState(7);
  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      <SegmentedControl
        aria-label="Range"
        options={[
          { value: 7, label: '7 days' },
          { value: 30, label: '30 days' },
          { value: 90, label: '90 days', disabled: true },
        ]}
        value={days}
        onValueChange={setDays}
      />
      <SegmentedControl aria-label="Period" fullWidth options={['Daily', 'Weekly', 'Monthly', 'Yearly']} defaultValue="Weekly" />
      <SegmentedControl
        aria-label="Layout"
        shape="pill"
        options={[
          { value: 'list', icon: icon('M2 4h12M2 8h12M2 12h12'), 'aria-label': 'List' },
          { value: 'board', icon: icon('M3 3h4v10H3zM10 3h3v6h-3z'), 'aria-label': 'Board' },
        ]}
      />
      <output>{days} days</output>
    </div>
  );
}
