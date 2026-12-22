// Watermark server markup and tile geometry. The layer is drawn on the client.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { Watermark } from '@salmonui/layout/watermark';
import { spacing, tileLayout, toLines } from '../src/watermark/geometry.ts';

describe('Watermark', () => {
  it('renders only the container and its children on the server', () => {
    assert.equal(renderToString(h(Watermark, { content: 'Draft', className: 'x' }, 'Body')), '<div class="salmon-watermark x">Body</div>');
  });

  it('merges line fonts and drops empty lines', () => {
    assert.deepEqual(toLines(['A', '', { text: 'B', font: { size: 12 } }], { size: 20, weight: 'bold' }), [
      { text: 'A', font: { size: 20, weight: 'bold' } },
      { text: 'B', font: { size: 12, weight: 'bold' } },
    ]);
  });

  it('gap and offset are 0.25rem steps; the offset defaults to half the gap', () => {
    assert.deepEqual(spacing(undefined, undefined, 16), { gap: [100, 100], position: [0, 0] });
    assert.deepEqual(spacing([10, 20], 0, 16), { gap: [40, 80], position: [-20, -40] });
  });

  it('staggers two marks in a tile of two by two cells, mirrored right to left', () => {
    assert.deepEqual(tileLayout(100, 20, 0, [20, 30], false), { width: 240, height: 100, marks: [[60, 25], [180, 75]] });
    assert.deepEqual(tileLayout(100, 20, 0, [20, 30], true).marks, [[180, 25], [60, 75]]);
    const turned = tileLayout(100, 20, 90, [0, 0], false);
    assert.deepEqual([Math.round(turned.width), Math.round(turned.height)], [40, 200]);
  });
});
