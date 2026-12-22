'use client';

import { useState } from 'react';
import { Cascader, type CascaderPath } from '@salmonui/dropdowns/cascader';

interface Category {
  value: string;
  label: string;
  children?: Category[];
}

const CATEGORIES: Category[] = [
  {
    value: 'drinks',
    label: 'Drinks',
    children: [
      { value: 'tea', label: 'Tea' },
      { value: 'coffee', label: 'Coffee' },
    ],
  },
  {
    value: 'food',
    label: 'Food',
    children: [
      { value: 'bakery', label: 'Bakery', children: [{ value: 'bread', label: 'Bread' }, { value: 'cake', label: 'Cake' }] },
      { value: 'fruit', label: 'Fruit' },
    ],
  },
];

// Checkboxes: a fully checked branch is one path (`checkedStrategy="parent"`, the default).
export default function CascaderMultipleDemo() {
  const [paths, setPaths] = useState<readonly CascaderPath[]>([['drinks']]);
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 360 }}>
      <Cascader multiple fullWidth label="Categories" data={CATEGORIES} value={paths} onValueChange={setPaths} maxVisibleValues="responsive" placeholder="Pick categories" />
      <output>Value: {JSON.stringify(paths)}</output>
      <Cascader multiple fullWidth searchable label="Leaves" data={CATEGORIES} checkedStrategy="child" valueDisplay="count" placeholder="Pick products" />
    </div>
  );
}
