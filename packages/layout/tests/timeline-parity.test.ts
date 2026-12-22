// Timeline: loading, placement, color, pending, oppositeSize and variant.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { Timeline, TimelineItem, type TimelineItemProps } from '@salmonui/layout/timeline';

const html = (el: ReactElement) => renderToString(el);
const one = (props: TimelineItemProps) => html(h(Timeline, null, h(TimelineItem, props, 'A')));

describe('Timeline additions', () => {
  it('loading swaps the dot for a spinner and sets aria-busy', () => {
    assert.match(one({ loading: true }), /aria-busy="true">.*<span class="salmon-timeline-spinner"><\/span>/);
  });

  it('placement is a data attribute, from items too', () => {
    assert.match(html(h(Timeline, { items: [{ content: 'A', placement: 'start' as const }] })), /data-placement="start"/);
  });

  it('color sets the custom property next to the user style', () => {
    assert.match(one({ color: 'red', style: { opacity: 0.5 } }), /style="opacity:0.5;--salmon-timeline-color:red".*data-color=""/);
  });

  it('pending adds a last loading item, first with reverse; false adds none', () => {
    const items = [{ content: 'A' }];
    assert.match(html(h(Timeline, { items, pending: 'Wait' })), />A<\/div><\/li><li data-pending="".*aria-busy="true">.*Wait<\/div><\/li><\/ol>$/);
    assert.match(html(h(Timeline, { items, pending: 'Wait', reverse: true })), /^<ol[^>]*><li data-pending=""/);
    assert.equal(html(h(Timeline, { items, pending: false })), html(h(Timeline, { items })));
  });

  it('pendingMarker replaces the spinner', () => {
    const out = html(h(Timeline, { pending: true, pendingMarker: h('i') }));
    assert.match(out, /<i><\/i>/);
    assert.doesNotMatch(out, /salmon-timeline-spinner/);
  });

  it('oppositeSize and variant="outlined" reach the list', () => {
    assert.match(html(h(Timeline, { oppositeSize: 80, variant: 'outlined' })), /style="--salmon-timeline-opposite-size:80px".*data-variant="outlined"/);
  });
});
