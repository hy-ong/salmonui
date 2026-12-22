// Cascader server rendering and value display. Interaction is covered by
// tests/browser/cascader.spec.ts.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement, type ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { Cascader, CascaderPanel, type CascaderPanelProps, type CascaderProps } from '@salmonui/dropdowns/cascader';

interface Node {
  value: string;
  label: string;
  children?: Node[];
}

const data: Node[] = [
  { value: 'fruit', label: 'Fruit', children: [{ value: 'apple', label: 'Apple' }, { value: 'lime', label: 'Lime' }] },
  { value: 'veg', label: 'Vegetables', children: [{ value: 'leek', label: 'Leek' }] },
];

function render(props: Record<string, unknown> = {}): string {
  return renderToString(createElement(Cascader as (p: CascaderProps<Node>) => ReactNode, { data, 'aria-label': 'Food', ...props } as unknown as CascaderProps<Node>));
}

describe('Cascader server rendering', () => {
  it('renders the trigger with the path labels and no popup', () => {
    const html = render({ defaultValue: ['fruit', 'lime'] });
    assert.match(html, /<button[^>]*role="combobox"/);
    assert.match(html, /aria-haspopup="tree"/);
    assert.match(html, />Fruit \/ Lime</);
    assert.doesNotMatch(html, /role="tree"/);
  });

  it('shows the values of levels that are not loaded', () => {
    assert.match(render({ defaultValue: ['fruit', 'kiwi'] }), />Fruit \/ kiwi</);
  });

  it('renders chips and "+N" for a multiple value', () => {
    const html = render({ multiple: true, defaultValue: [['fruit', 'apple'], ['veg']], maxVisibleValues: 1 });
    assert.equal(html.match(/class="salmon-cascader-chip"/g)?.length, 1);
    assert.match(html, />Fruit \/ Apple</);
    assert.match(html, />\+1</);
  });

  it('submits each path as JSON through a hidden select', () => {
    const html = render({ name: 'food', defaultValue: ['fruit', 'apple'] });
    assert.match(html, /<select[^>]*name="food"/);
    assert.match(html, /<option value="\[&quot;fruit&quot;,&quot;apple&quot;\]" selected="">/);
  });
});

describe('CascaderPanel server rendering', () => {
  it('renders the columns of the value', () => {
    const html = renderToString(createElement(CascaderPanel as (p: CascaderPanelProps<Node>) => ReactNode, { data, 'aria-label': 'Food', defaultValue: ['fruit', 'lime'] } as CascaderPanelProps<Node>));
    assert.match(html, /role="tree"/);
    assert.equal(html.match(/role="group"/g)?.length, 2);
    assert.match(html, />Apple</);
    assert.doesNotMatch(html, />Leek</);
  });
});
