'use client';

import { useState } from 'react';
import { Cascader, type CascaderPath } from '@salmonui/dropdowns/cascader';

interface Place {
  value: string;
  label: string;
  children?: Place[];
  disabled?: boolean;
}

const PLACES: Place[] = [
  {
    value: 'tw',
    label: 'Taiwan',
    children: [
      { value: 'tpe', label: 'Taipei', children: [{ value: 'daan', label: 'Daan' }, { value: 'xinyi', label: 'Xinyi' }] },
      { value: 'tnn', label: 'Tainan', children: [{ value: 'east', label: 'East' }, { value: 'anping', label: 'Anping' }] },
    ],
  },
  {
    value: 'jp',
    label: 'Japan',
    children: [
      { value: 'tyo', label: 'Tokyo', children: [{ value: 'shibuya', label: 'Shibuya' }] },
      { value: 'osa', label: 'Osaka', disabled: true },
    ],
  },
];

// A controlled leaf-only Cascader, one that also accepts parents, and a searchable one.
export default function CascaderDemo() {
  const [place, setPlace] = useState<CascaderPath | null>(['tw', 'tnn', 'anping']);
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 320 }}>
      <Cascader label="District" data={PLACES} value={place} onValueChange={setPlace} placeholder="Pick a district" />
      <output>Value: {place ? place.join(' / ') : 'none'}</output>
      <Cascader label="Area (any level)" data={PLACES} changeOnSelect expandOn="hover" placeholder="Pick an area" />
      <Cascader label="Search" data={PLACES} searchable highlightMatches placeholder="Pick a district" searchPlaceholder="Search districts" />
    </div>
  );
}
