'use client';
import { useState } from 'react';
import { Button } from '@salmonui/buttons/button';
import { Dialog } from '@salmonui/overlays/dialog';

const wait = () => new Promise((resolve) => setTimeout(resolve, 1200));

export default function DialogActionsDemo() {
  const [status, setStatus] = useState('Draft');
  return (
    <div>
      <div className="demo-toolbar">
        <Dialog
          title="Archive the draft?"
          trigger={<Dialog.Trigger render={(p) => <Button {...p} variant="outline">Archive</Button>} />}
          onConfirm={() => setStatus('Archived')}
          onCancel={() => setStatus('Draft')}
        >
          <Dialog.Body>Archived drafts leave the work list.</Dialog.Body>
        </Dialog>
        <Dialog
          title="Publish the price list?"
          trigger={<Dialog.Trigger render={(p) => <Button {...p}>Publish</Button>} />}
          confirmLabel="Publish"
          onConfirm={async () => {
            await wait();
            setStatus('Published');
          }}
        >
          <Dialog.Body>All branches see the new prices.</Dialog.Body>
        </Dialog>
      </div>
      <p>
        <output>{status}</output>
      </p>
    </div>
  );
}
