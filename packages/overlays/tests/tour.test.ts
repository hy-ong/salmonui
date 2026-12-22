// Server markup of Tour: nothing, even when it starts open.
import assert from 'node:assert/strict';
import { it } from 'node:test';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { Tour } from '@salmonui/overlays/tour';

it('Tour renders nothing on the server', () => {
  assert.equal(renderToString(h(Tour, { defaultOpen: true, steps: [{ title: 'Welcome' }] })), '');
});
