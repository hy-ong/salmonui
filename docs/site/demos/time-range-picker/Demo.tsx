'use client';

import { useState } from 'react';
import { TimeRangePicker } from '@salmonui/calendars/time-range-picker';

export default function TimeRangePickerDemo() {
  const [value, setValue] = useState('');
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
      <TimeRangePicker label="Opening hours" defaultValue={{ start: '09:00', end: '18:00' }} onValueChange={(_, d) => setValue(d.iso)} />
      <TimeRangePicker label="Shift" minuteStep={15} min="06:00" max="22:00" hourCycle="h23" onValueChange={(_, d) => setValue(d.iso)} />
      <TimeRangePicker
        label="Availability"
        allowEmpty={[false, true]}
        placeholderValue={['09:00', '18:00']}
        showNowButton
        presets={[
          { label: 'Morning', value: { start: '09:00', end: '12:00' } },
          { label: 'Afternoon', value: { start: '13:00', end: '18:00' } },
        ]}
        onValueChange={(_, d) => setValue(d.iso)}
      />
      <output style={{ flexBasis: '100%' }}>details.iso: {value || 'none yet'}</output>
    </div>
  );
}
