'use client';
import { useState } from 'react';
import { Button } from '@salmonui/buttons/button';
import { Popconfirm } from '@salmonui/overlays/popconfirm';

export default function PopconfirmDemo() {
  const [status, setStatus] = useState('Order 1042');
  return (
    <div>
      <div className="demo-toolbar">
        <Popconfirm
          title="Delete order 1042?"
          description="This cannot be undone."
          tone="danger"
          confirmLabel="Delete"
          onCancel={() => setStatus('Kept')}
          onConfirm={() => new Promise((resolve) => setTimeout(() => resolve(setStatus('Deleted')), 800))}
        >
          <Button tone="danger">Delete</Button>
        </Popconfirm>
        <Popconfirm title="Archived orders are read only" placement="end" showCancel={false} confirmLabel="Archive" onConfirm={() => setStatus('Archived')}>
          <Button variant="outline">Archive</Button>
        </Popconfirm>
      </div>
      <p>
        <output>{status}</output>
      </p>
    </div>
  );
}
