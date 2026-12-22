'use client';

import { useEffect, useState } from 'react';
import { Button } from '@salmonui/buttons/button';
import { Grid } from '@salmonui/layout/grid';
import { StatisticTimer } from '@salmonui/layout/statistic';

const SHORT = 10_000;
const LONG = 3 * 86_400_000;

export default function StatisticTimerDemo() {
  // Target and start times are set after mount: the clock is not read while rendering.
  const [times, setTimes] = useState<{ start: number; short: number; long: number } | null>(null);
  const [finished, setFinished] = useState(false);
  useEffect(() => {
    const now = Date.now();
    setTimes({ start: now, short: now + SHORT, long: now + LONG });
  }, []);
  if (!times) return null;
  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
      <Grid columns={3} style={{ inlineSize: '100%' }}>
        <StatisticTimer title="Offer ends in" value={times.short} onFinish={() => setFinished(true)} tone={finished ? 'danger' : 'neutral'} />
        <StatisticTimer title="Release in" value={times.long} format="D [days] HH:mm:ss" />
        <StatisticTimer title="Time on page" value={times.start} direction="up" />
      </Grid>
      <Button
        variant="outline"
        disabled={!finished}
        onClick={() => {
          setFinished(false);
          setTimes({ ...times, short: Date.now() + SHORT });
        }}
      >
        Restart
      </Button>
    </div>
  );
}
