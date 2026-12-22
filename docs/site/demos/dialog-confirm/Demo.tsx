'use client';
import { useState } from 'react';
import { Button } from '@salmonui/buttons/button';
import { dialog, DialogProvider } from '@salmonui/overlays/dialog';

const wait = () => new Promise((resolve) => setTimeout(resolve, 800));

export default function DialogConfirmDemo() {
  const [status, setStatus] = useState('Order 1042');

  const remove = async () => {
    const deleted = await dialog.confirm({ title: 'Delete order 1042?', description: 'This cannot be undone.', confirmLabel: 'Delete', tone: 'danger', onConfirm: wait });
    setStatus(deleted ? 'Deleted' : 'Kept');
    if (deleted) await dialog.success({ title: 'Order deleted' });
  };

  return (
    <DialogProvider>
      <Button tone="danger" onClick={remove}>
        Delete order
      </Button>
      <p>
        <output>{status}</output>
      </p>
    </DialogProvider>
  );
}
