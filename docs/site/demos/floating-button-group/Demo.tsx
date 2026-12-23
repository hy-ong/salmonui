'use client';

import { useRef, useState } from 'react';
import { Button } from '@salmonui/buttons/button';
import { BackToTop, FloatingButtonGroup } from '@salmonui/buttons/floating-button';

const icon = (d: string) => (
  <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d={d} />
  </svg>
);

const panel = { border: '1px solid var(--salmon-border-subtle)', borderRadius: 'var(--salmon-radius-lg)', blockSize: 260 } as const;

export default function FloatingButtonGroupDemo() {
  const [last, setLast] = useState('none');
  const scroller = useRef<HTMLDivElement | null>(null);
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ ...panel, position: 'relative', padding: 16 }}>
        Last action: <output>{last}</output>
        <FloatingButtonGroup aria-label="Actions" trigger="hover" floatingScope="parent" size="sm">
          <Button iconOnly aria-label="Edit" iconStart={icon('M3 13l1-3 7-7 2 2-7 7z')} onClick={() => setLast('edit')} />
          <Button iconOnly aria-label="Messages, 3 unread" badge={3} iconStart={icon('M2 4h12v8H2zM2 4l6 5 6-5')} onClick={() => setLast('messages')} />
        </FloatingButtonGroup>
      </div>
      <div style={{ position: 'relative' }}>
        <div ref={scroller} tabIndex={0} role="region" aria-label="Long content" style={{ ...panel, overflow: 'auto' }}>
          <div style={{ blockSize: 1200, padding: 16 }}>Scroll down</div>
        </div>
        <BackToTop target={scroller} threshold={200} floatingScope="parent" shape="rounded" size="sm" showProgress />
      </div>
    </div>
  );
}
