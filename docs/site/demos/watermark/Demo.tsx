'use client';
import { Button } from '@salmonui/buttons/button';
import { Watermark } from '@salmonui/layout/watermark';
import { Dialog } from '@salmonui/overlays/dialog';

const LOGO = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="80" fill="gray" fill-opacity="0.25"><circle cx="40" cy="40" r="32"/><text x="84" y="54" font-family="sans-serif" font-size="40" font-weight="700">ACME</text></svg>',
)}`;

const area = { blockSize: 240 };

export default function WatermarkDemo() {
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <Watermark content="SalmonUI">
        <div style={area} />
      </Watermark>
      <Watermark content={[{ text: 'Confidential', font: { size: 20, weight: 'bold' } }, { text: 'ada@example.com', font: { size: 12, style: 'italic' } }]}>
        <div style={area} />
      </Watermark>
      <Watermark image={LOGO} content="ACME" width={120} height={40}>
        <div style={area} />
      </Watermark>
      <Watermark content="Internal">
        <div style={area}>
          <Dialog trigger={<Dialog.Trigger render={(p) => <Button {...p}>Open report</Button>} />} closeButton>
            <Dialog.Title>Quarterly report</Dialog.Title>
            <Dialog.Body>
              <div style={area}>Revenue rose 12% over the previous quarter.</div>
            </Dialog.Body>
          </Dialog>
        </div>
      </Watermark>
    </div>
  );
}
