// Avatar: breakpoint sizes, image attributes, long text and the group overflow on the server.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { Avatar, AvatarGroup } from '@salmonui/layout/avatar';

// React 19 hoists an image preload <link> before the markup.
const html = (el: ReactElement) => renderToString(el).replace(/^(<link [^>]*>)+/, '');

describe('Avatar parity', () => {
  it('fills the breakpoint sizes upwards', () => {
    const out = html(h(Avatar, { name: 'A', size: { sm: 32, lg: 56 } }));
    assert.match(out, /--salmon-avatar-size-base:40px;--salmon-avatar-size-sm:32px;--salmon-avatar-size-md:32px;--salmon-avatar-size-lg:56px;--salmon-avatar-size-xl:56px;--salmon-avatar-size-2xl:56px/);
    assert.match(out, /data-responsive=""/);
    assert.doesNotMatch(out, /data-size/);
  });

  it('gives the image srcSet, sizes, crossOrigin and draggable', () => {
    const out = html(h(Avatar, { srcSet: '/a.png 1x', sizes: '40px', crossOrigin: 'anonymous', draggable: false, onImageError: () => false }));
    assert.match(out, /<img crossorigin="anonymous" sizes="40px" srcSet="\/a.png 1x" alt="" class="salmon-avatar-image" draggable="false"\/>/i);
    assert.equal(out.match(/draggable/g)?.length, 1);
  });

  it('wraps only text over two characters for fitting', () => {
    assert.match(html(h(Avatar, null, 'Ada')), /<span class="salmon-avatar-fit">Ada<\/span>/);
    assert.doesNotMatch(html(h(Avatar, { gap: 2 }, 'AL')), /salmon-avatar-fit/);
  });

  it('wraps and styles the +N avatar', () => {
    const out = html(
      h(
        AvatarGroup,
        { max: 1, overflowProps: { tone: 'primary', className: 'mine' }, renderOverflow: (hidden, avatar) => h('button', { 'data-hidden': hidden.length }, avatar) },
        h(Avatar, { name: 'A' }),
        h(Avatar, { name: 'B' }),
        h(Avatar, { name: 'C' }),
      ),
    );
    assert.match(out, /<button data-hidden="2"><span role="img" aria-label="2 more" class="salmon-avatar salmon-avatar-overflow mine" data-size="md" data-shape="circle" data-tone="primary">/);
  });
});
