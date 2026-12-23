// Transfer browser page (tests/browser/transfer.spec.ts). `?case=` picks the
// scenario:
//
//   basic    two lists, controlled value (default)
//   search   searchable lists
//   paged    pageSize={3}
//   oneway   oneWay with two chosen items
//   custom   oneWay with both lists drawn by renderList, in a 24rem box
//
// Every value change is recorded in `window.__transferChanges`.
import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@salmonui/core/styles.css';
import '@salmonui/dropdowns/transfer/styles.css';
import './app.css';
import { Transfer, type TransferKey, type TransferListRenderProps } from '@salmonui/dropdowns/transfer';

declare global {
  interface Window {
    __transferChanges: { value: readonly TransferKey[]; to: string; values: readonly TransferKey[]; source: string }[];
  }
}
window.__transferChanges = [];

const params = new URLSearchParams(location.search);
const scenario = params.get('case') ?? 'basic';

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'apricot', label: 'Apricot' },
  { value: 'banana', label: 'Banana' },
  { value: 'blueberry', label: 'Blueberry' },
  { value: 'cherry', label: 'Cherry', disabled: true },
  { value: 'date', label: 'Date' },
  { value: 'fig', label: 'Fig' },
  { value: 'grape', label: 'Grape' },
];

function Page() {
  const [value, setValue] = useState<readonly TransferKey[]>(scenario === 'oneway' || scenario === 'custom' ? ['banana', 'fig'] : ['grape']);
  return (
    <section style={scenario === 'custom' ? { inlineSize: '24rem' } : undefined} dir={params.get('dir') === 'rtl' ? 'rtl' : 'ltr'} data-salmon-a11y-root="">
      <Transfer
        data={fruits}
        value={value}
        onValueChange={(next, event) => {
          window.__transferChanges.push({ value: next, to: event.to, values: event.values, source: event.source });
          setValue(next);
        }}
        aria-label="Fruit"
        searchable={scenario === 'search'}
        oneWay={scenario === 'oneway' || scenario === 'custom'}
        {...(scenario === 'paged' ? { pageSize: 3 } : {})}
        {...(scenario === 'custom'
          ? {
              renderList: ({ side, items, selectedValues, onItemSelect, onItemsRemove }: TransferListRenderProps<(typeof fruits)[number]>) => (
                <ul>
                  {items.map((item) => (
                    <li key={item.value}>
                      {side === 'source' ? (
                        <label>
                          <input type="checkbox" checked={selectedValues.includes(item.value)} onChange={(event) => onItemSelect(item.value, event.target.checked)} />
                          {item.label}
                        </label>
                      ) : (
                        <button type="button" onClick={() => onItemsRemove([item.value])}>{`Drop ${item.label}`}</button>
                      )}
                    </li>
                  ))}
                </ul>
              ),
            }
          : {})}
      />
      <output data-testid="value">{value.join(',')}</output>
    </section>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main className="app">
      <Page />
    </main>
  </StrictMode>,
);
