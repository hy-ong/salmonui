'use client';
import { useRef } from 'react';
import { Anchor, type AnchorItem } from '@salmonui/navigation/anchor';

const ITEMS: AnchorItem[] = [
  { href: '#anchor-account', label: 'Account' },
  {
    href: '#anchor-billing',
    label: 'Billing',
    items: [
      { href: '#anchor-invoices', label: 'Invoices' },
      { href: '#anchor-methods', label: 'Payment methods' },
    ],
  },
  { href: '#anchor-security', label: 'Security' },
];

const SECTIONS = ITEMS.flatMap((item) => [item, ...(item.items ?? [])]);

export default function AnchorDemo() {
  const container = useRef<HTMLDivElement>(null);
  return (
    <div style={{ display: 'flex', gap: 24 }}>
      <div ref={container} tabIndex={0} role="region" aria-label="Settings" style={{ position: 'relative', flex: 1, height: 320, paddingInline: 16, overflow: 'auto' }}>
        {SECTIONS.map((section) => (
          <section key={section.href} id={section.href.slice(1)} style={{ minHeight: 240 }}>
            <h3 style={{ marginBlock: 0, paddingBlock: 16 }}>{section.label}</h3>
            <p>The settings of this section.</p>
          </section>
        ))}
      </div>
      <Anchor aria-label="Settings sections" items={ITEMS} scrollContainer={container} history="none" style={{ width: 180 }} />
    </div>
  );
}
