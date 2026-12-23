// Image server markup and preview geometry. Loading and the preview need a browser.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { LocaleProvider } from '@salmonui/core/locale';
import { zhHant } from '@salmonui/locales/zh-Hant';
import { Image, ImagePreviewGroup } from '@salmonui/layout/image';
import { clampPan, initialTransform, turn, zoomAt } from '../dist/image/transform.js';

// React 19 hoists an image preload <link> before the markup; it is not the component's output.
const html = (el: ReactElement) => renderToString(el).replace(/^(<link [^>]*>)+/, '');

describe('Image', () => {
  it('server markup: the placeholder under the image, then the preview button named after alt', () => {
    const out = html(h(Image, { src: '/a.png', alt: 'Harbor', width: 200, placeholder: true, loading: 'lazy' }));
    assert.match(out, /^<span class="salmon-image" style="width:200px" data-status="loading" data-width=""><span class="salmon-image-placeholder" data-shimmer="" aria-hidden="true"><\/span><img /);
    assert.match(out, /<img [^>]*loading="lazy"/);
    assert.match(out, /<button type="button" class="salmon-image-cover" aria-haspopup="dialog" aria-label="Preview: Harbor">/);
  });

  it('a progress placeholder is a progressbar, clamped to 100', () => {
    const out = html(h(Image, { src: '/a.png', alt: 'Harbor', placeholder: { progress: 140 } }));
    assert.match(out, /<span class="salmon-image-placeholder"><span class="salmon-image-progress" role="progressbar" aria-label="Harbor" aria-valuenow="100"/);
    assert.match(html(h(Image, { alt: 'Harbor', placeholder: { progress: 10 } })), /<img [^>]*hidden=""/);
  });

  it('preview={false}, on the image or its group, renders no button; an open preview adds nothing on the server', () => {
    assert.doesNotMatch(html(h(Image, { src: '/a.png', preview: false })), /<button/);
    assert.doesNotMatch(html(h(ImagePreviewGroup, { preview: false }, h(Image, { src: '/a.png' }))), /<button/);
    assert.doesNotMatch(html(h(Image, { src: '/a.png', preview: { defaultOpen: true } })), /<dialog|<template/);
  });

  it('reads the LocaleProvider; localeText wins', () => {
    const zh = (props: Record<string, unknown>) => html(h(LocaleProvider, { locale: 'zh-Hant', localeText: zhHant }, h(Image, { src: '/a.png', ...props })));
    assert.match(zh({}), /aria-label="預覽"/);
    assert.match(zh({ localeText: { preview: 'Open' } }), /aria-label="Open"/);
  });

  it('zooms about a point, keeps a larger image over the stage and turns a mirrored one the way it looks', () => {
    const t = initialTransform(1, 50);
    const zoomed = zoomAt(t, 2, { x: 100, y: -50 });
    assert.deepEqual([zoomed.scale, zoomed.x, zoomed.y], [2, -100, 50]);
    const image = { width: 400, height: 200 };
    const stage = { width: 600, height: 500 };
    // 800 x 400 in 600 x 500: 100px of room sideways, centered vertically.
    assert.deepEqual([clampPan({ ...zoomed, x: -150 }, image, stage).x, clampPan(zoomed, image, stage).y], [-100, 0]);
    assert.equal(turn(t, true).rotate, 90);
    assert.equal(turn({ ...t, flipX: true }, true).rotate, -90);
  });
});
