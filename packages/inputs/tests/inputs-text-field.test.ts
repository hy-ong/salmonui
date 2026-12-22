// TextField and SearchField server markup. Interaction tests live in tests/browser/inputs.spec.ts.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { SearchField, TextArea, TextField } from '@salmonui/inputs/text-field';

const html = (node: Parameters<typeof renderToString>[0]): string => renderToString(node).replaceAll('<!-- -->', '');

describe('TextField markup', () => {
  it('showCount describes the input and marks a count over count.max', () => {
    const out = html(h(TextField, { label: 'T', showCount: true, defaultValue: 'abcd', count: { max: 3 } }));
    const id = /<span class="salmon-text-field-count" id="([^"]+)" data-limit="" data-exceeded="">4 \/ 3<\/span>/.exec(out)?.[1];
    assert.ok(id && new RegExp(`<input[^>]*aria-describedby="${id}"`).test(out));
    assert.match(html(h(TextArea, { showCount: true, maxLength: 10, defaultValue: 'ab' })), />2 \/ 10</);
  });

  it('addons wrap the group; variant and warning are data attributes', () => {
    const out = html(h(TextField, { startAddon: 'https://', variant: 'filled', warning: true }));
    assert.match(out, /^<div[^>]*data-warning=""/);
    assert.match(out, /class="salmon-input-addons"[^>]*data-variant="filled"/);
    assert.match(out, /data-position="start">https:\/\/<\/span>/);
    assert.doesNotMatch(html(h(TextField, {})), /salmon-input-addons|data-variant/);
  });

  it('SearchField is a named search input with a search button', () => {
    const out = html(h(SearchField, { label: 'Q' }));
    assert.match(out, /<input[^>]*type="search"/);
    assert.match(out, /<button type="button" class="salmon-text-field-search" aria-label="Search">/);
    assert.match(html(h(SearchField, { loading: true, searchButton: 'Go' })), /aria-busy="true"><span[^>]*><\/span>Go</);
  });
});
