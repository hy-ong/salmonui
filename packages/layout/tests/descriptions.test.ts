import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { Descriptions, type DescriptionsProps } from '@salmonui/layout/descriptions';

const render = (props: DescriptionsProps): string => renderToString(h(Descriptions, props));
/** The span variables of each item, in order. */
const spans = (html: string): string[] =>
  [...html.matchAll(/class="salmon-descriptions-item" style="([^"]*)"/g)].map((m) => m[1]!.replaceAll('--salmon-descriptions-own-span-', ''));

describe('Descriptions', () => {
  it('renders a titled dl of terms and values', () => {
    const html = render({ id: 'order', title: 'Order', items: [{ label: 'Number', children: 'SO-1' }, { children: 'No label' }] });
    assert.match(html, /<h3 id="order-title" class="salmon-descriptions-title">Order<\/h3>/);
    assert.match(html, /<dl aria-labelledby="order-title"/);
    assert.match(html, /<dt[^>]*>Number<\/dt><dd[^>]*>SO-1<\/dd>/);
    assert.equal(html.match(/<dt/g)?.length, 1);
  });

  it('names the list, not the root, and leaves out an empty header', () => {
    const html = render({ 'aria-label': 'Order fields', items: [] });
    assert.match(html, /<dl aria-label="Order fields"/);
    assert.equal(html.match(/aria-label/g)?.length, 1);
    assert.ok(!html.includes('salmon-descriptions-header'));
  });

  it('shrinks, fills and completes rows', () => {
    const html = render({ columns: 3, items: [{ span: 2 }, { span: 2 }, {}, { span: 'filled' }, {}] });
    assert.deepEqual(spans(html), ['base:2', 'base:1', 'base:1', 'base:2', 'base:3']);
  });

  it('writes the spans that change at a breakpoint', () => {
    const html = render({ columns: { base: 1, md: 3 }, items: [{}, { span: { lg: 2 } }] });
    assert.match(html, /--salmon-descriptions-own-columns-sm:1;--salmon-descriptions-own-columns-md:3/);
    assert.deepEqual(spans(html), ['base:1', 'base:1;md:2']);
  });

  it('doubles the spans of a bordered horizontal list and drops the colon', () => {
    const html = render({ bordered: true, columns: 2, items: [{ label: 'A' }, { label: 'B' }] });
    assert.deepEqual(spans(html), ['base:2', 'base:2']);
    assert.match(html, /data-bordered="true"/);
    assert.ok(!html.includes('data-colon'));
  });
});
