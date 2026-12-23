// Cascader browser page (tests/browser/cascader.spec.ts). ?dir=rtl mirrors the page.
// Every fixture sits in a wrapper with an id (#cs-<name>); value changes append to window.__events.
import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Cascader, CascaderPanel } from '@salmonui/dropdowns/cascader';
import { ThemeProvider } from '@salmonui/core/theme';
import '@salmonui/core/styles.css';
import '@salmonui/dropdowns/cascader/styles.css';

interface Node {
  value: string;
  label: string;
  children?: Node[];
  lazy?: boolean;
}

const win = window as unknown as { __events: unknown[] };
win.__events = [];
const log = (name: string) => (value: unknown) => void win.__events.push([name, value]);

const DATA: Node[] = [
  {
    value: 'fruit',
    label: 'Fruit',
    children: [
      { value: 'apple', label: 'Apple' },
      { value: 'citrus', label: 'Citrus', children: [{ value: 'lemon', label: 'Lemon' }, { value: 'lime', label: 'Lime' }] },
    ],
  },
  { value: 'veg', label: 'Vegetables', children: [{ value: 'leek', label: 'Leek' }] },
  { value: 'nuts', label: 'Nuts' },
];

const LAZY: Node[] = [{ value: 'share', label: 'Share', lazy: true }];

let fail = true;
const loadChildren = (): Promise<Node[]> =>
  new Promise((resolve, reject) => {
    // StrictMode and aborted requests aside, the first answer is a failure.
    setTimeout(() => {
      if (fail) {
        fail = false;
        reject(new Error('offline'));
      } else resolve([{ value: 'report', label: 'Report' }]);
    }, 300);
  });

const box = (id: string, children: ReactNode): ReactNode => (
  <div id={`cs-${id}`} style={{ display: 'grid', gap: 4, justifyItems: 'start' }}>
    <span id={`cs-${id}-label`}>{id}</span>
    {children}
  </div>
);

function Page(): ReactNode {
  return (
    <ThemeProvider theme={{ colorScheme: 'light' }}>
      <main data-salmon-a11y-root="" style={{ display: 'flex', flexWrap: 'wrap', gap: 24, padding: 16 }}>
        <h1 style={{ flexBasis: '100%' }}>Cascader</h1>
        {box('single', <Cascader aria-labelledby="cs-single-label" data={DATA} name="food" onValueChange={log('single')} />)}
        {box('any', <Cascader aria-labelledby="cs-any-label" data={DATA} changeOnSelect onValueChange={log('any')} />)}
        {box('multi', <Cascader multiple aria-labelledby="cs-multi-label" data={DATA} onValueChange={log('multi')} />)}
        {box(
          'fit',
          <div style={{ inlineSize: 220 }}>
            <Cascader multiple maxVisibleValues="responsive" aria-labelledby="cs-fit-label" data={DATA} defaultValue={[['fruit', 'apple'], ['fruit', 'citrus', 'lemon'], ['nuts']]} />
          </div>,
        )}
        {box('search', <Cascader aria-labelledby="cs-search-label" data={DATA} searchable onValueChange={log('search')} />)}
        {box('lazy', <Cascader aria-labelledby="cs-lazy-label" data={LAZY} hasChildren={(n) => n.lazy === true} loadChildren={loadChildren} onValueChange={log('lazy')} />)}
        {box('panel', <CascaderPanel aria-labelledby="cs-panel-label" data={DATA} onValueChange={log('panel')} />)}
      </main>
    </ThemeProvider>
  );
}

if (new URLSearchParams(location.search).get('dir') === 'rtl') document.documentElement.dir = 'rtl';
createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
