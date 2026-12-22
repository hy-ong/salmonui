'use client';
import { useRef, useState } from 'react';
import { Button } from '@salmonui/buttons/button';
import { Tour } from '@salmonui/overlays/tour';

export default function TourDemo() {
  const create = useRef<HTMLButtonElement>(null);
  const exportOrders = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="demo-toolbar">
        <Button tone="primary" onClick={() => setOpen(true)}>
          Start tour
        </Button>
        <Button ref={create}>New order</Button>
        <Button ref={exportOrders}>Export</Button>
      </div>
      <Tour
        open={open}
        onOpenChange={setOpen}
        steps={[
          { title: 'Orders', description: 'Two actions to get started.' },
          { target: create, title: 'New order', description: 'Create an order.' },
          { target: exportOrders, title: 'Export', description: 'Download the order list.' },
        ]}
      />
    </div>
  );
}
