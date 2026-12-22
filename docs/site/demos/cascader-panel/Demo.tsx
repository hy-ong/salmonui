'use client';

import { useState } from 'react';
import { CascaderPanel, type CascaderPath } from '@salmonui/dropdowns/cascader';

interface Folder {
  value: string;
  label: string;
  children?: Folder[];
  lazy?: boolean;
}

const FOLDERS: Folder[] = [
  { value: 'docs', label: 'Documents', children: [{ value: 'cv', label: 'CV.pdf' }, { value: 'tax', label: 'Taxes.pdf' }] },
  { value: 'share', label: 'Team share', lazy: true },
];

const loadChildren = (folder: Folder): Promise<Folder[]> => new Promise((resolve) => setTimeout(() => resolve([1, 2, 3].map((i) => ({ value: `${folder.value}-${i}`, label: `Report ${i}` }))), 600));

// The columns inline, with a level loaded on demand.
export default function CascaderPanelDemo() {
  const [path, setPath] = useState<CascaderPath | null>(['docs', 'cv']);
  return (
    <div style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
      <CascaderPanel aria-label="Files" data={FOLDERS} value={path} onValueChange={setPath} hasChildren={(f) => f.lazy === true} loadChildren={loadChildren} />
      <output>Value: {path ? path.join(' / ') : 'none'}</output>
    </div>
  );
}
