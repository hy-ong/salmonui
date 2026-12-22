import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { Divider } from '@salmonui/layout/divider';

describe('Divider', () => {
  it('an hr without a title, also for empty children', () => {
    const out = renderToString(h(Divider));
    assert.equal(out, '<hr class="salmon-divider" data-orientation="horizontal" data-variant="solid" data-size="md"/>');
    for (const children of [null, false, '']) assert.equal(renderToString(h(Divider, null, children)), out);
  });

  it('vertical is a separator span and ignores the title', () => {
    assert.equal(
      renderToString(h(Divider, { orientation: 'vertical', variant: 'dashed', size: 'sm' }, 'Title')),
      '<span class="salmon-divider" data-orientation="vertical" data-variant="dashed" data-size="sm" role="separator" aria-orientation="vertical"></span>',
    );
  });

  it('a title sits between two decorative lines and has no separator role', () => {
    assert.equal(
      renderToString(h(Divider, { plain: true }, 'Details')),
      '<div class="salmon-divider" data-orientation="horizontal" data-variant="solid" data-size="md" data-title-align="center" data-plain="">' +
        '<span class="salmon-divider-line" aria-hidden="true"></span><span class="salmon-divider-title">Details</span><span class="salmon-divider-line" aria-hidden="true"></span></div>',
    );
  });

  it('titleOffset and thickness write own variables; offset 0 leaves out the near line', () => {
    const out = renderToString(h(Divider, { titleAlign: 'start', titleOffset: 8, thickness: 2 }, 'T'));
    assert.match(out, /style="--salmon-divider-own-thickness:2px;--salmon-divider-own-offset:2rem"/);
    assert.match(renderToString(h(Divider, { titleAlign: 'start', titleOffset: 0 }, 'T')), /data-title-align="start"[^>]*><span class="salmon-divider-title">/);
    assert.match(renderToString(h(Divider, { titleAlign: 'end', titleOffset: 0 }, 'T')), /T<\/span><\/div>$/);
    assert.doesNotMatch(renderToString(h(Divider, { titleOffset: 0 }, 'T')), /own-offset/);
  });
});
