// Icon server markup.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type SVGProps } from 'react';
import { renderToString } from 'react-dom/server';
import { Icon } from '@salmonui/buttons/icon';

const svg = h('svg', { viewBox: '0 0 16 16' });

describe('Icon markup', () => {
  it('is decorative without a label', () => {
    const out = renderToString(h(Icon, null, svg));
    assert.match(out, /^<span aria-hidden="true" class="salmon-icon"/);
    assert.match(out, /<svg viewBox="0 0 16 16">/);
    assert.doesNotMatch(out, /role=|data-spin/);
  });

  it('is a named image with a label', () => {
    const out = renderToString(h(Icon, { label: 'Search' }, svg));
    assert.match(out, /role="img"/);
    assert.match(out, /aria-label="Search"/);
    assert.doesNotMatch(out, /aria-hidden/);
  });

  it('renders a component with spin, rotate and size', () => {
    const Glyph = (props: SVGProps<SVGSVGElement>) => h('svg', props);
    const out = renderToString(h(Icon, { component: Glyph, spin: true, rotate: 90, size: 24, className: 'mine' }));
    assert.match(out, /class="salmon-icon mine"/);
    assert.match(out, /style="font-size:24px;rotate:90deg"/);
    assert.match(out, /data-spin=""/);
    assert.match(out, /<svg width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false">/);
  });
});
