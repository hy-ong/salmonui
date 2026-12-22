import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { Splitter, SplitterPane } from '@salmonui/layout/splitter';

const html = (el: ReactElement) => renderToString(el);

describe('Splitter parity props', () => {
  it('collapsible renders a button beside, not inside, the separator', () => {
    const out = html(h(Splitter, null, h(SplitterPane, { id: 'a', collapsible: true }), h(SplitterPane, { id: 'b' })));
    assert.match(out, /tabindex="0"><\/div><div class="salmon-splitter-controls"><button type="button" class="salmon-splitter-collapse" data-side="start" data-pane-id="a" aria-label="Collapse" aria-controls="[^"]+-a" aria-expanded="true" tabindex="-1">/);
  });

  it('lazy and handleIcon mark and fill the separator', () => {
    const out = html(h(Splitter, { lazy: true, handleIcon: '::' }, h(SplitterPane, { id: 'a' }), h(SplitterPane, { id: 'b' })));
    assert.match(out, /data-lazy=""><span class="salmon-splitter-handle" aria-hidden="true">::<\/span><\/div>/);
  });

  it('unmountCollapsed drops the content of a collapsed pane', () => {
    const out = html(h(Splitter, { unmountCollapsed: true }, h(SplitterPane, { id: 'a', collapsible: true, collapsed: true }, 'Hidden'), h(SplitterPane, { id: 'b' })));
    assert.doesNotMatch(out, /Hidden/);
  });
});
