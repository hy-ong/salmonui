'use client';
import { useRef, useState } from 'react';
import { Anchor } from '@salmonui/navigation/anchor';

const ITEMS = ['Overview', 'Specifications', 'Reviews', 'Shipping'].map((label) => ({ href: `#product-${label.toLowerCase()}`, label }));

export default function AnchorHorizontalDemo() {
  const container = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  return (
    <div>
      <div ref={container} tabIndex={0} role="region" aria-label="Product" style={{ position: 'relative', height: 320, overflow: 'auto' }}>
        <Anchor aria-label="Product sections" orientation="horizontal" items={ITEMS} scrollContainer={container} targetOffset={48} history="none" onActiveChange={setActive} />
        {ITEMS.map((item) => (
          <section key={item.href} id={item.href.slice(1)} style={{ minHeight: 280, paddingInline: 16 }}>
            <h3 style={{ marginBlock: 0, paddingBlock: 16 }}>{item.label}</h3>
            <p>Product details.</p>
          </section>
        ))}
      </div>
      <p>
        <output>{active ?? 'No section'}</output>
      </p>
    </div>
  );
}
