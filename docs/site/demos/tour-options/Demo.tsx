'use client';
import { useRef, useState } from 'react';
import { Button } from '@salmonui/buttons/button';
import { Tour } from '@salmonui/overlays/tour';

export default function TourOptionsDemo() {
  const search = useRef<HTMLButtonElement>(null);
  const filter = useRef<HTMLButtonElement>(null);
  const share = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState('Not finished');

  const start = () => {
    setStep(0);
    setResult('Not finished');
    setOpen(true);
  };

  return (
    <div>
      <div className="demo-toolbar">
        <Button tone="primary" onClick={start}>
          Start tour
        </Button>
        <Button ref={search}>Search</Button>
        <Button ref={filter}>Filter</Button>
        <Button ref={share}>Share</Button>
      </div>
      <p>
        <output>{result}</output>
      </p>
      <Tour
        tone="primary"
        mask={false}
        lockScroll={false}
        open={open}
        onOpenChange={setOpen}
        step={step}
        onStepChange={setStep}
        onFinish={() => setResult('Finished')}
        renderIndicators={({ step: index, count }) => (
          <span>
            {index + 1} / {count}
          </span>
        )}
        steps={[
          { target: search, title: 'Search', description: 'Find an order.', nextButton: { children: 'Show filters' } },
          { target: filter, title: 'Filter', description: 'Narrow the list.', nextButton: { children: 'Show sharing' } },
          { target: share, title: 'Share', description: 'Send the list to a colleague.', nextButton: { children: 'Got it' } },
        ]}
      />
    </div>
  );
}
