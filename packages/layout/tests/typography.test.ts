import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { Link, Paragraph, Text, Title } from '@salmonui/layout/typography';

const html = (el: ReactElement) => renderToString(el);

describe('Typography', () => {
  it('renders the element of each component, with decorations nested in a fixed order', () => {
    assert.equal(html(h(Text, null, 'Hi')), '<span class="salmon-typography" data-kind="text">Hi</span>');
    assert.match(html(h(Title, { level: 3 }, 'Hi')), /^<h3 [^>]*data-level="3"[^>]*>Hi<\/h3>$/);
    assert.match(html(h(Paragraph, null, 'Hi')), /^<p [^>]*data-size="md"[^>]*>Hi<\/p>$/);
    assert.match(html(h(Text, { keyboard: true, strong: true, strikethrough: true }, 'K')), /<strong><del><kbd>K<\/kbd><\/del><\/strong>/);
  });

  it('Link adds rel for a new tab and drops href when disabled', () => {
    assert.match(html(h(Link, { href: '/a', target: '_blank' }, 'A')), /rel="noopener noreferrer"/);
    const out = html(h(Link, { href: '/a', disabled: true }, 'A'));
    assert.ok(!out.includes('href='));
    assert.match(out, /role="link"/);
    assert.match(out, /aria-disabled="true"/);
  });

  it('keeps the copy button outside links and headings, inside other elements', () => {
    assert.match(html(h(Link, { href: '/a', copyable: true }, 'A')), /^<span class="salmon-typography-row"[^>]*><a [^>]*>.*<\/a><span class="salmon-typography-controls"><button type="button"/);
    assert.match(html(h(Title, { copyable: true }, 'T')), /<\/h1><span class="salmon-typography-controls"><button/);
    assert.match(html(h(Paragraph, { copyable: true }, 'P')), /^<p [^>]*><span class="salmon-typography-content">P<\/span><span class="salmon-typography-controls"><button[^>]*aria-label="Copy"/);
  });

  it('clamps on the server and renders the full text with its suffix', () => {
    const out = html(h(Paragraph, { truncate: { lines: 3, suffix: '.pdf', expandable: true } }, 'report'));
    assert.match(out, /--salmon-typography-own-lines:3/);
    assert.match(out, /data-clamp="multi" data-suffix="">report\.pdf<\/span>/);
    assert.ok(!out.includes('salmon-typography-expand'));
  });
});
