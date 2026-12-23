// List: items, bands, frame, grid, loading and the item parts render on the server.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { ConfigProvider } from '@salmonui/core/config';
import { List, ListItem, ListItemMeta } from '@salmonui/layout/list';

const html = (el: ReactElement) => renderToString(el);

describe('List parity', () => {
  it('renders items with renderItem, wrapping anything but a ListItem', () => {
    const out = html(h(List<string>, { items: ['a', 'b'], renderItem: (item: string) => (item === 'a' ? item : h(ListItem, { id: item }, item)) }));
    assert.equal(out, '<ul class="salmon-list"><li class="salmon-list-item">a</li><li id="b" class="salmon-list-item">b</li></ul>');
  });

  it('frames the bands and keeps the DOM props on the list', () => {
    const out = html(h(List, { header: 'H', footer: 'F', loadMore: 'M', pagination: 'P', bordered: true, className: 'x' }, h(ListItem, null, 'a')));
    assert.equal(
      out,
      '<div class="salmon-list-frame" data-bordered=""><div class="salmon-list-header">H</div><ul class="salmon-list x"><li class="salmon-list-item">a</li></ul><div class="salmon-list-footer">F</div><div class="salmon-list-load-more">M</div><div class="salmon-list-pagination">P</div></div>',
    );
  });

  it('shows empty without a list for no items', () => {
    assert.equal(html(h(List, { items: [], empty: 'none' })), '<div class="salmon-list-frame"><div class="salmon-list-empty">none</div></div>');
  });

  it('takes the size and the empty state of ConfigProvider', () => {
    const wrap = (child: ReactElement) => html(h(ConfigProvider, { size: 'sm', renderEmpty: (name) => `No ${name}` }, child));
    assert.equal(wrap(h(List, null, 'x')), '<ul class="salmon-list" data-size="sm">x</ul>');
    assert.equal(wrap(h(List, { items: [], renderItem: () => null })), '<div class="salmon-list-frame"><div class="salmon-list-empty">No List</div></div>');
  });

  it('shows the built-in empty state by default and nothing for null', () => {
    assert.match(html(h(List, { items: [] })), /^<div class="salmon-list-frame"><div class="salmon-list-empty"><div class="salmon-empty-state">.*No data/);
    assert.equal(html(h(List, { items: [], empty: null })), '<div class="salmon-list-frame"></div>');
  });

  it('leaves out null items and actions, and keeps the key of a returned element', () => {
    assert.equal(html(h(List<number>, { items: [1, 2], renderItem: (n: number) => (n === 1 ? null : 'b') })), '<ul class="salmon-list"><li class="salmon-list-item">b</li></ul>');
    assert.match(html(h(ListItem, { actions: [false, 'edit'] }, 'a')), /<ul class="salmon-list-item-actions"><li>edit<\/li><\/ul>/);
    assert.doesNotMatch(html(h(ListItem, { actions: [null] }, 'a')), /salmon-list-item-actions/);
    const list = List<string>({ items: ['x'], renderItem: (id: string) => h(ListItem, { key: id }, id) }) as ReactElement<{ children: ReactElement[] }>;
    assert.equal(list.props.children[0]?.key, 'x');
  });

  it('the skeleton follows size and dividers', () => {
    assert.match(html(h(List, { loading: true, items: [], size: 'sm', columns: 2 })), /class="salmon-list-skeleton" data-size="sm" data-dividers="false"/);
  });

  it('writes size, dividers, layout and the grid variables', () => {
    const out = html(h(List, { size: 'sm', dividers: false, layout: 'vertical', columns: 3, gap: 2 }, h(ListItem, null, 'a')));
    assert.match(out, /^<ul style="--salmon-list-own-columns:3;--salmon-list-own-gap:0.5rem" class="salmon-list" data-size="sm" data-dividers="false" data-layout="vertical" data-columns="3">/);
  });

  it('loading shows three skeleton rows without items and keeps the list with them', () => {
    const empty = html(h(List, { loading: true, items: [], empty: 'none' }));
    assert.match(empty, /aria-busy="true"><div class="salmon-list-skeleton" aria-hidden="true">/);
    assert.equal(empty.match(/salmon-list-skeleton-row/g)?.length, 3);
    assert.doesNotMatch(empty, /<ul|none/);
    assert.match(html(h(List, { loading: true }, h(ListItem, null, 'a'))), /aria-busy="true"><ul class="salmon-list">/);
  });

  it('ListItem splits actions and extra from the content', () => {
    const out = html(h(ListItem, { actions: ['edit'], extra: 'x' }, 'a'));
    assert.equal(out, '<li class="salmon-list-item"><div class="salmon-list-item-main">a</div><ul class="salmon-list-item-actions"><li>edit</li></ul><div class="salmon-list-item-extra">x</div></li>');
  });

  it('ListItemMeta renders media, title and description', () => {
    assert.equal(List.Meta, ListItemMeta);
    assert.equal(
      html(h(ListItemMeta, { media: 'm', title: 't', description: 'd' })),
      '<div class="salmon-list-item-meta"><div class="salmon-list-item-meta-media">m</div><div class="salmon-list-item-meta-content"><div class="salmon-list-item-meta-title">t</div><div class="salmon-list-item-meta-description">d</div></div></div>',
    );
  });
});
