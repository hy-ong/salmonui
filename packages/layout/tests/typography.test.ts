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

  it('shimmer sets the timing and aria-busy, not when disabled', () => {
    assert.match(html(h(Text, { shimmer: { duration: [2, 0] } }, 'A')), /data-shimmer="" aria-busy="true" style="--salmon-typography-own-motion:2;--salmon-typography-own-wait:0"/);
    assert.doesNotMatch(html(h(Text, { shimmer: true, disabled: true }, 'A')), /shimmer|aria-busy/);
  });

  it('part classes reach the row, text and buttons; the copy button takes a tabIndex', () => {
    const out = html(h(Title, { copyable: { tabIndex: -1 }, classNames: { row: 'r', content: 'c', controls: 'b', copy: 'p' } }, 'T'));
    assert.match(out, /^<div class="salmon-typography-row r".*class="salmon-typography-content c".*class="salmon-typography-controls b"><button type="button" class="salmon-typography-copy p" tabindex="-1"/);
  });

  it('a multi-line expandable text is clamped by CSS on the server', () => {
    assert.match(html(h(Paragraph, { truncate: { lines: 2, expandable: true } }, 'a ', h('b', null, 'c'))), /data-lines="multi".*data-clamp="multi"><span class="salmon-typography-piece">a <\/span><span class="salmon-typography-piece"><b>c<\/b><\/span><\/span><\/p>$/);
  });

  it('a Text keeps an inline box: no suffix layout before a multi-line expand button, inline when expanded', () => {
    assert.match(html(h(Text, { truncate: { lines: 2, suffix: '.pdf', expandable: true } }, 'report')), /^<span class="salmon-typography" data-kind="text" data-lines="multi" style=/);
    assert.match(html(h(Text, { truncate: { lines: 2, expandable: 'collapsible', defaultExpanded: true } }, 'report')), /^<span [^>]*data-inline=""/);
  });

  it('clamps on the server and renders the full text with its suffix', () => {
    const out = html(h(Paragraph, { truncate: { lines: 3, suffix: '.pdf', expandable: true } }, 'report'));
    assert.match(out, /--salmon-typography-own-lines:3/);
    assert.match(out, /data-clamp="multi" data-suffix="">report\.pdf<\/span>/);
    assert.ok(!out.includes('salmon-typography-expand'));
  });
});
