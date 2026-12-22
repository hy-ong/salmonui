'use client';

import { useRef, useState } from 'react';
import { Button } from '@salmonui/buttons/button';
import { Radio, RadioGroup } from '@salmonui/inputs/radio-group';
import { QRCode, type QRCodeApi, type QRCodeStatus } from '@salmonui/charts/barcode';

const STATUSES: readonly QRCodeStatus[] = ['active', 'loading', 'expired', 'scanned'];
const LOGO = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#1a237e"/><circle cx="16" cy="16" r="7" fill="#fff"/></svg>')}`;

// The four statuses on a bordered code with an image logo, and PNG export through the ref.
export default function QRCodeStatusDemo() {
  const [status, setStatus] = useState<QRCodeStatus>('expired');
  const ref = useRef<QRCodeApi>(null);
  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
      <RadioGroup label="Status" name="qr-status" orientation="horizontal" value={status} onValueChange={(next) => setStatus(next as QRCodeStatus)}>
        {STATUSES.map((s) => (
          <Radio key={s} value={s}>
            {s}
          </Radio>
        ))}
      </RadioGroup>
      <QRCode ref={ref} value="https://salmonui.dev" logoSrc={LOGO} width={200} bordered status={status} onRefresh={() => setStatus('active')} />
      <Button variant="outline" type="button" onClick={() => void ref.current?.export({ format: 'png', fileName: 'qr-code.png' })}>
        Download PNG
      </Button>
    </div>
  );
}
