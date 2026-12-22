'use client';

import { useState } from 'react';
import { Button } from '@salmonui/buttons/button';
import { Grid } from '@salmonui/layout/grid';
import { Statistic } from '@salmonui/layout/statistic';

const arrow = (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M8 13V3M4 7l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export default function StatisticDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
      <Grid columns={4} style={{ inlineSize: '100%' }}>
        <Statistic title="Active users" value={112893} loading={loading} />
        <Statistic title="Revenue" value={48250.5} format={{ style: 'currency', currency: 'USD' }} loading={loading} />
        <Statistic title="Growth" value={11.284} precision={2} suffix="%" tone="success" prefix={arrow} loading={loading} />
        <Statistic title="Orders" value={9280} loading={loading} />
      </Grid>
      <Button variant="outline" onClick={() => setLoading(!loading)}>
        {loading ? 'Show values' : 'Show loading'}
      </Button>
    </div>
  );
}
