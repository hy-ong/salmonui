// FloatingButtonGroup and BackToTop server markup.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { Button } from '@salmonui/buttons/button';
import { BackToTop, FloatingButtonGroup } from '@salmonui/buttons/floating-button';

const edit = h(Button, { iconOnly: true, 'aria-label': 'Edit' });

describe('FloatingButtonGroup markup', () => {
  it('without a trigger it is a named group whose buttons float with it', () => {
    const out = renderToString(h(FloatingButtonGroup, { 'aria-label': 'Actions', shape: 'rounded' }, edit));
    assert.match(out, /^<div role="group" aria-label="Actions" class="salmon-floating-button-group" data-position="bottomEnd" data-scope="viewport" data-direction="up">/);
    assert.match(out, /data-shape="rounded" data-icon-only="" data-floating="group"/);
  });

  it('a trigger names itself, and shows the buttons only while open', () => {
    const closed = renderToString(h(FloatingButtonGroup, { 'aria-label': 'Actions', trigger: 'click', floating: 'topStart' }, edit));
    assert.match(closed, /data-direction="down"/);
    assert.match(closed, /aria-label="Actions"[^>]*aria-expanded="false"/);
    assert.doesNotMatch(closed, /Edit/);
    const open = renderToString(h(FloatingButtonGroup, { 'aria-label': 'Actions', trigger: 'hover', defaultOpen: true }, edit));
    assert.match(open, /aria-expanded="true" aria-controls="([^"]+)"[\s\S]*id="\1" role="group"/);
    assert.match(open, /aria-label="Edit"/);
  });

  it('BackToTop renders nothing on the server', () => {
    assert.equal(renderToString(h(BackToTop, {})), '');
  });
});
