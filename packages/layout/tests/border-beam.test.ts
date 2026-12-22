// Server markup of BorderBeam: it renders complete HTML on the server.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { BorderBeam } from '@salmonui/layout/border-beam';

const html = (el: ReactElement) => renderToString(el);

describe('BorderBeam', () => {
  it('wraps children with one aria-hidden layer and the default settings', () => {
    const out = html(h(BorderBeam, null, h('p', null, 'a')));
    assert.match(out, /^<div class="salmon-border-beam" data-radius="lg"><p>a<\/p><span class="salmon-border-beam-layer" aria-hidden="true"/);
    assert.match(out, /--salmon-border-beam-width:1px;--salmon-border-beam-outset:0px;--salmon-border-beam-size:100px;--salmon-border-beam-duration:6s;--salmon-border-beam-delay:0s/);
    assert.match(out, /--salmon-border-beam-gradient:linear-gradient\(to left, var\(--salmon-color-primary\), transparent\)/);
  });

  it('without children is an aria-hidden overlay; count spreads the beams with negative delays', () => {
    const out = html(h(BorderBeam, { count: 3 }));
    assert.match(out, /^<div class="salmon-border-beam" data-overlay="" aria-hidden="true">/);
    assert.deepEqual([...out.matchAll(/--salmon-border-beam-delay:([^;]+)/g)].map((m) => m[1]), ['0s', '-2s', '-4s']);
  });

  it('items win over count and inherit the props; stops map to the first 70%', () => {
    const color = [{ color: 'red', percent: 0 }, { color: 'blue', percent: 100 }];
    const out = html(h(BorderBeam, { count: 5, size: 40, items: [{ color }, { size: '3rem' }] }));
    assert.equal(out.match(/salmon-border-beam-layer/g)?.length, 2);
    assert.match(out, /linear-gradient\(to left, red 0%, blue 70%, transparent\)/);
    assert.deepEqual([...out.matchAll(/--salmon-border-beam-size:([^;]+)/g)].map((m) => m[1]), ['40px', '3rem']);
  });
});
