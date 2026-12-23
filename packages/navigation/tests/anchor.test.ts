// Server markup of Anchor: plain links, nested lists only when vertical, no current link before mount.
import assert from 'node:assert/strict';
import { it } from 'node:test';
import { createElement as h, Fragment } from 'react';
import { renderToString } from 'react-dom/server';
import { Anchor, AnchorLink } from '@salmonui/navigation/anchor';

const items = [{ href: '#a', label: 'A', items: [{ href: '#b', label: 'B', target: '_blank' }] }];

it('Anchor renders every link on the server', () => {
  const html = renderToString(h(Anchor, { items, 'aria-label': 'Sections', offsetTop: 8 }));
  assert.match(html, /^<nav aria-label="Sections" class="salmon-anchor" style="top:8px" data-orientation="vertical" data-sticky="" data-indicator="">/);
  assert.match(html, /<a href="#b" target="_blank" rel="noopener" class="salmon-anchor-link" style="--salmon-anchor-depth:1">B<\/a>/);
  assert.doesNotMatch(html, /aria-current/);
  assert.doesNotMatch(renderToString(h(Anchor, { items, orientation: 'horizontal' })), /#b/);
});

it('Anchor.Link children render as the same items do', () => {
  assert.equal(Anchor.Link, AnchorLink);
  const links = h(Fragment, null, h(Anchor.Link, { href: '#a', label: 'A' }, h(Fragment, null, h(Anchor.Link, { href: '#b', label: 'B', target: '_blank' }))));
  assert.equal(renderToString(h(Anchor, null, links)), renderToString(h(Anchor, { items })));
});
