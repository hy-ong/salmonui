'use client';
import { useRef, useState } from 'react';
import { Button } from '@salmonui/buttons/button';
import { Affix } from '@salmonui/layout/affix';

const ORDERS = Array.from({ length: 24 }, (_, i) => `Order ${10248 + i}`);

export default function AffixDemo() {
  const container = useRef<HTMLDivElement>(null);
  const [affixed, setAffixed] = useState(false);
  return (
    <div style={{ maxWidth: 420 }}>
      <div ref={container} tabIndex={0} role="region" aria-label="Orders" style={{ height: 280, overflow: 'auto', border: '1px solid var(--salmon-border-subtle)', borderRadius: 'var(--salmon-radius-lg)' }}>
        <p style={{ margin: 0, padding: 16 }}>Scroll the list. The toolbar stays at the top and the total at the bottom.</p>
        <Affix scrollContainer={container} onAffixedChange={setAffixed}>
          <div style={{ display: 'flex', gap: 8, padding: 8, background: 'var(--salmon-surface-raised)' }}>
            <Button size="sm" tone="primary">
              New order
            </Button>
            <Button size="sm">Export</Button>
          </div>
        </Affix>
        <ul style={{ margin: 0, padding: 16 }}>
          {ORDERS.map((order) => (
            <li key={order}>{order}</li>
          ))}
        </ul>
        <Affix scrollContainer={container} offsetBottom={0}>
          <div style={{ padding: 8, background: 'var(--salmon-surface-raised)' }}>{ORDERS.length} orders</div>
        </Affix>
        <p style={{ margin: 0, padding: 16 }}>End of the list.</p>
      </div>
      <p>
        <output>{affixed ? 'Toolbar affixed' : 'Toolbar in place'}</output>
      </p>
    </div>
  );
}
