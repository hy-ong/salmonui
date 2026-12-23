// Masonry server markup and placement. Measurement needs a browser.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { Masonry, MasonryItem } from '@salmonui/layout/masonry';
import { arrangeMasonry } from '../dist/masonry/layout.js';

const html = (el: ReactElement) => renderToString(el);

describe('Masonry', () => {
  it('server markup: items in order, own variables, the column of an item', () => {
    const out = html(h(Masonry, { columns: 2, gap: 2 }, h('p', { key: 'a' }, 'A'), h(MasonryItem, { key: 'b', column: 5 }, 'B')));
    assert.equal(
      out,
      '<div class="salmon-masonry" style="--salmon-masonry-own-base:2;--salmon-masonry-own-gap:0.5rem"><div class="salmon-masonry-item"><p>A</p></div><div style="grid-column:2" class="salmon-masonry-item">B</div></div>',
    );
    assert.equal(Masonry.Item, MasonryItem);
  });

  it('responsive columns: base defaults to 1; items render through renderItem', () => {
    const out = html(h(Masonry, { columns: { md: 3 }, items: [{ key: 1, data: 'x', column: 1 }], renderItem: (item, { index }) => `${item.data}${index}` }));
    assert.equal(out, '<div class="salmon-masonry" style="--salmon-masonry-own-base:1;--salmon-masonry-own-md:3"><div class="salmon-masonry-item">x0</div></div>');
  });

  it('writes a gap per breakpoint, filled from the smaller ones, and an axis over it', () => {
    const out = html(h(Masonry, { gap: { base: 1, md: 4 }, rowGap: 2 }));
    assert.match(out, /--salmon-masonry-own-column-gap:0\.25rem;--salmon-masonry-own-column-gap-sm:0\.25rem;--salmon-masonry-own-column-gap-md:1rem;.*--salmon-masonry-own-row-gap:0\.5rem/);
  });

  it('places items with known heights on the server', () => {
    const out = html(h(Masonry, { columns: 2, classNames: { item: 'x' }, items: [{ key: 1, height: 100 }, { key: 2, height: 50 }, { key: 3, height: 30 }] }));
    assert.match(out, /data-placed=""/);
    assert.match(out, /<div style="--salmon-masonry-own-column:2;--salmon-masonry-own-top:calc\(50px \+ 1 \* var\(--salmon-masonry-gap-now\)\);block-size:30px" class="salmon-masonry-item x"><\/div><\/div>$/);
    assert.doesNotMatch(html(h(Masonry, { items: [{ key: 1, height: 100 }, { key: 2 }] })), /data-placed/);
  });

  it('places into the shortest column, honours a column and clamps it', () => {
    assert.deepEqual(arrangeMasonry([100, 50, 30, 20], [], 2, 10), {
      placements: [
        { column: 0, top: 0 },
        { column: 1, top: 0 },
        { column: 1, top: 60 },
        { column: 1, top: 100 },
      ],
      height: 120,
    });
    assert.deepEqual(arrangeMasonry([10, 10], [7, 1], 2, 5), { placements: [{ column: 1, top: 0 }, { column: 1, top: 15 }], height: 25 });
    assert.deepEqual(arrangeMasonry([], [], 3, 10), { placements: [], height: 0 });
  });
});
