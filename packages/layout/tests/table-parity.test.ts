// Table: size, striped, bordered and hoverable.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { Table, type TableProps } from '@salmonui/layout/table';

const open = (props: TableProps) => /<table[^>]*>/.exec(renderToString(h(Table, props)))?.[0];

describe('Table additions', () => {
  it('size is a data attribute on the table', () => {
    assert.equal(open({ size: 'sm' }), '<table class="salmon-table" data-size="sm">');
  });

  it('striped, bordered and hoverable add their attribute only when true', () => {
    assert.equal(open({ striped: true }), '<table class="salmon-table" data-striped="">');
    assert.equal(open({ bordered: true }), '<table class="salmon-table" data-bordered="">');
    assert.equal(open({ hoverable: true }), '<table class="salmon-table" data-hoverable="">');
    assert.equal(open({ striped: false, bordered: false, hoverable: false }), '<table class="salmon-table">');
  });
});
