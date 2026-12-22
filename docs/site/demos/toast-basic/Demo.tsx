'use client';

import { useRef, useState } from 'react';
import { Button } from '@salmonui/buttons/button';
import { Toaster, useToast } from '@salmonui/notifications/toast';

// Tones, an action toast, a loading update and a countdown bar, from the
// global queue, which useToast() reaches inside the Toaster.
function Controls() {
  const queue = useToast();
  const upload = useRef('');
  const [uploading, setUploading] = useState(false);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Button onClick={() => queue.success('Saved', { description: 'Your changes are stored.', progress: true })}>
        Success
      </Button>
      <Button onClick={() => queue.add({ title: 'Upload failed', description: 'The file is larger than 10 MB.', tone: 'danger', dismissible: true })}>
        Danger
      </Button>
      <Button
        onClick={() =>
          queue.add({
            title: 'Message archived',
            actions: [{ label: 'Undo', altText: 'Press F6 to reach Undo', onAction: () => queue.add({ title: 'Restored', tone: 'info' }) }],
            dismissible: true,
          })
        }
      >
        With action
      </Button>
      <Button
        onClick={() => {
          if (upload.current) {
            queue.update(upload.current, { loading: false, title: 'Uploaded', tone: 'success', duration: 4000, progress: true });
            upload.current = '';
            setUploading(false);
          } else {
            upload.current = queue.loading('Uploading…').id;
            setUploading(true);
          }
        }}
      >
        {uploading ? 'Finish upload' : 'Start upload'}
      </Button>
      <Button variant="ghost" onClick={() => {
          queue.dismiss();
          upload.current = '';
          setUploading(false);
        }}
      >
        Dismiss all
      </Button>
    </div>
  );
}

export default function ToastBasicDemo() {
  return (
    <Toaster>
      <Controls />
    </Toaster>
  );
}
