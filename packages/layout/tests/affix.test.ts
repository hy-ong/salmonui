// Server markup of Affix: sticky from the first paint, the offsets as variables.
import assert from 'node:assert/strict';
import { it } from 'node:test';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { Affix } from '@salmonui/layout/affix';

it('Affix sticks to the top by default and only to the bottom with offsetBottom alone', () => {
  assert.equal(renderToString(h(Affix, null, 'a')), '<div class="salmon-affix" style="--salmon-affix-top:0px" data-strategy="sticky"><div class="salmon-affix-content">a</div></div>');
  assert.match(renderToString(h(Affix, { offsetBottom: 8 }, 'a')), /style="--salmon-affix-bottom:8px"/);
});
