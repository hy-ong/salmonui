// Tour browser page (tests/browser/tour.spec.ts): a page taller than the screen.
//
//   ?free    lockScroll={false}
//
// The first step's next button keeps the step until #accept is checked.
import { StrictMode, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@salmonui/core/styles.css';
import '@salmonui/buttons/button/styles.css';
import '@salmonui/overlays/tour/styles.css';
import { ThemeProvider } from '@salmonui/core/theme';
import { Tour } from '@salmonui/overlays/tour';

const params = new URLSearchParams(location.search);

function Page() {
  const first = useRef<HTMLInputElement>(null);
  const second = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <div id="page" style={{ blockSize: 3000, padding: 24 }}>
      <button type="button" id="start" onClick={() => setOpen(true)}>
        Start
      </button>
      <label>
        <input ref={first} type="checkbox" id="accept" /> Accept
      </label>
      <div id="box" style={{ blockSize: 60, inlineSize: 120, overflow: 'auto' }}>
        <div style={{ blockSize: 200 }} />
      </div>
      <button ref={second} type="button" id="second" style={{ position: 'absolute', insetBlockStart: 2000 }}>
        Second
      </button>
      <Tour
        open={open}
        onOpenChange={setOpen}
        lockScroll={params.has('free') ? false : undefined}
        steps={[
          {
            target: first,
            title: 'Terms',
            nextButton: {
              onClick: (event) => {
                if (!first.current?.checked) event.preventDefault();
              },
            },
          },
          { target: second, title: 'Second' },
        ]}
      />
    </div>
  );
}

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <ThemeProvider theme={{ colorScheme: 'light' }}>
      <Page />
    </ThemeProvider>
  </StrictMode>,
);
