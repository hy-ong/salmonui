// Transfer server rendering and markup contract. Moving, search, paging and
// removal are covered by tests/browser/transfer.spec.ts.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement, type ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { Transfer, type TransferProps } from '@salmonui/dropdowns/transfer';

function render<T>(props: TransferProps<T>): string {
  return renderToString(createElement(Transfer as (p: TransferProps<T>) => ReactNode, props));
}

function count(html: string, pattern: RegExp): number {
  return html.match(new RegExp(pattern.source, 'g'))?.length ?? 0;
}

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry', disabled: true },
  { value: 'date', label: 'Date' },
];

const labels = (html: string): string[] => [...html.matchAll(/class="salmon-listbox-label">([^<]*)</g)].map((m) => m[1] as string);

describe('Transfer server rendering', () => {
  it('lists the source in data order and the target in value order, ignoring unknown keys', () => {
    const html = render({ data: fruits, value: ['date', 'missing', 'apple'] });
    assert.equal(count(html, /role="listbox"/), 2);
    assert.deepEqual(labels(html), ['Banana', 'Cherry', 'Date', 'Apple']);
    assert.match(html, /aria-label="Available"/);
    assert.match(html, /aria-label="Selected"/);
    assert.match(html, /aria-label="Move to selected"[^>]*disabled=""/);
    assert.match(html, /aria-label="Move to available"[^>]*disabled=""/);
  });

  it('counts the checked items and enables the matching move button', () => {
    const html = render({ data: fruits, defaultSelection: { source: ['apple'], target: [] } });
    assert.match(html, />1\/4</);
    assert.match(html, /data-state="mixed"/);
    assert.doesNotMatch(html, /aria-label="Move to selected"[^>]*disabled/);
  });

  it('names the lists by their titles', () => {
    const html = render({ data: fruits, titles: ['Stock', 'Basket'] });
    const id = /id="([^"]+)" class="salmon-transfer-title">Stock</.exec(html)?.[1];
    assert.ok(id);
    assert.ok(html.includes(`aria-labelledby="${id}"`));
    assert.doesNotMatch(html, /aria-label="Available"/);
  });

  it('oneWay renders remove buttons in a grid and one move button', () => {
    const html = render({ data: fruits, oneWay: true, defaultValue: ['banana'] });
    assert.match(html, /role="grid"/);
    assert.match(html, /aria-label="Remove Banana"/);
    assert.equal(count(html, /class="salmon-transfer-action"/), 1);
    assert.equal(count(html, /type="checkbox"/), 1);
  });

  it('pages the default lists and not the ones drawn by renderList', () => {
    const paged = render({ data: fruits, pageSize: 2 });
    assert.match(paged, />1 \/ 2</);
    assert.deepEqual(labels(paged), ['Apple', 'Banana']);
    const custom = render({ data: fruits, pageSize: 2, renderList: ({ side, items }) => (side === 'source' ? createElement('p', null, `${items.length} rows`) : undefined) });
    assert.match(custom, />4 rows</);
    assert.equal(count(custom, /class="salmon-transfer-pagination"/), 1);
  });
});
