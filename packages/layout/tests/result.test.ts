import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { LocaleProvider } from '@salmonui/core/locale';
import { Result } from '@salmonui/layout/result';

describe('Result', () => {
  it('renders the parts in order with a decorative graphic', () => {
    const out = renderToString(h(Result, { status: 'success', title: 'Paid', description: 'Order 1', action: 'Back' }, 'Detail'));
    assert.match(out, /^<div class="salmon-result" data-status="success"><div class="salmon-result-icon" aria-hidden="true"><svg /);
    assert.match(out, /<\/svg><\/div><div class="salmon-result-title">Paid<\/div><div class="salmon-result-description">Order 1<\/div><div class="salmon-result-action">Back<\/div><div class="salmon-result-content">Detail<\/div><\/div>$/);
  });

  it('built-in title by default; title={null} and icon={null} leave the root empty', () => {
    assert.match(renderToString(h(Result)), /data-status="info".*<div class="salmon-result-title">Information<\/div><\/div>$/);
    assert.equal(renderToString(h(Result, { title: null, icon: null })), '<div class="salmon-result" data-status="info"></div>');
  });

  it('a numeric status equals the string one', () => {
    assert.equal(renderToString(h(Result, { status: 404 })), renderToString(h(Result, { status: '404' })));
    assert.match(renderToString(h(Result, { status: 404 })), /data-status="404".*Page not found/);
  });

  it('LocaleProvider overrides the built-in title; localeText wins', () => {
    const under = (props: Record<string, unknown>) =>
      renderToString(h(LocaleProvider, { localeText: { result: { forbidden: 'No entry' } } }, h(Result, { status: 403, ...props })));
    assert.match(under({}), />No entry</);
    assert.match(under({ localeText: { forbidden: 'Stop' } }), />Stop</);
  });
});
