// Headings that cover the following headings (`column.headerColSpan`): the
// markup, keyboard moves past covered columns, moves of the whole heading, and
// the rendered column range under column virtualization.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createColumnMetrics, type FocusState } from '@salmonui/data-grid/engine';
import type { DataGridColumn } from '@salmonui/data-grid';
import { revealPastFixed } from '../dist/data-grid/fixed-zone.js';
import { headerBlockOf, shareWidth, wholeHeadings } from '../dist/data-grid/header-spans.js';
import { count, newInstance, people, render, type Person } from './fixtures.ts';

const columns: readonly DataGridColumn<Person>[] = [
  { field: 'id', header: 'ID', primaryKey: true },
  { field: 'name', header: 'Name', headerColSpan: 2 },
  { field: 'age', header: 'Age', headerColSpan: 0 },
  { field: 'active', header: 'Active' },
];

function make() {
  const instance = newInstance<Person>({ data: people(5), columns, reorderable: true, 'aria-label': 'People' }, ':hs:');
  const { engine } = instance;
  const target = () => (engine.getModuleState<FocusState>('focus') as FocusState).target;
  const move = (direction: string) => engine.dispatch({ type: 'focus.move', direction });
  const visible = () => engine.getSnapshot().columns.visible.map((c) => c.columnId);
  return { instance, engine, target, move, visible };
}

describe('headerColSpan', () => {
  it('renders one heading over the covered columns and no heading for them', () => {
    const html = render({ columns });
    assert.equal(count(html, /role="columnheader"/), 3);
    assert.match(html, /role="columnheader"[^>]*aria-colindex="2"[^>]*aria-colspan="2"/);
    assert.match(html, /role="columnheader"[^>]*aria-colindex="4"/);
  });

  it('is one stop of the arrow keys, and ArrowDown returns to the covered column', () => {
    const { engine, target, move } = make();
    engine.dispatch({ type: 'focus.set', target: { kind: 'cell', rowId: 'p0', columnId: 'age' } });
    move('up');
    assert.deepEqual(target(), { kind: 'header', columnId: 'name', level: 0 });
    move('down');
    assert.deepEqual(target(), { kind: 'cell', rowId: 'p0', columnId: 'age' });
    move('up');
    move('right');
    assert.equal(target()?.columnId, 'active');
    move('left');
    assert.equal(target()?.columnId, 'name');
    move('left');
    assert.equal(target()?.columnId, 'id');
  });

  it('covers its columns only while they follow it, and moves with them', () => {
    const { instance, engine, visible } = make();
    const block = () => headerBlockOf(engine.getSnapshot().columns, 'name');
    instance.headerCommand('moveRight', 'name');
    assert.deepEqual(visible(), ['id', 'active', 'name', 'age']);
    instance.headerCommand('moveRight', 'active');
    assert.deepEqual(visible(), ['id', 'name', 'age', 'active']);
    engine.dispatch({ type: 'columns.move', columnId: 'active', toIndex: 2 });
    assert.deepEqual(block(), ['name']);
    engine.dispatch({ type: 'columns.move', columnId: 'active', toIndex: 3 });
    assert.deepEqual(block(), ['name', 'age']);
    engine.dispatch({ type: 'columns.hide', keys: ['age'] });
    assert.deepEqual(block(), ['name']);
  });

  it('follows a reordered columns prop, also when the grid already shows that order', () => {
    const { instance, engine, visible } = make();
    const block = () => headerBlockOf(engine.getSnapshot().columns, 'name');
    const sync = (order: readonly number[]) =>
      instance.syncProps({ data: instance.props.data ?? [], columns: order.map((i) => columns[i] as DataGridColumn<Person>), reorderable: true, 'aria-label': 'People' });
    sync([0, 1, 3, 2]);
    assert.deepEqual(visible(), ['id', 'name', 'active', 'age']);
    assert.deepEqual(block(), ['name', 'active']);
    engine.dispatch({ type: 'columns.move', columnId: 'age', toIndex: 2 });
    assert.deepEqual(block(), ['name']);
    sync([0, 1, 2, 3]);
    assert.deepEqual(visible(), ['id', 'name', 'age', 'active']);
    assert.deepEqual(block(), ['name', 'age']);
  });

  it('resizes its columns in proportion to their widths, within their limits', () => {
    const events: string[] = [];
    const instance = newInstance<Person>(
      {
        data: people(5),
        columns: [columns[0], { ...columns[1], width: 100 }, { ...columns[2], width: 300, maxWidth: 306 }, columns[3]],
        resizable: true,
        'aria-label': 'People',
        onColumnResizeEnd: (e: { field: string; width: number; previousWidth: number }) => events.push(`${e.field}:${e.previousWidth}:${e.width}`),
      },
      ':hs2:',
    );
    assert.equal(instance.headerCommand('resizeWider', 'name'), true);
    // 10 px as 2.5 + 7.5; the second column stops at 306.
    assert.deepEqual(events, ['name:100:104', 'age:300:306']);
    const { byId } = instance.engine.getSnapshot().columns;
    const pair = [byId.get('name'), byId.get('age')] as never;
    assert.deepEqual(shareWidth(pair, [100, 300], 200), [50, 150]);
    assert.deepEqual(shareWidth(pair, [100, 300], 401).reduce((a, b) => a + b), 401);
  });

  it('is revealed whole before a fixed column', () => {
    const { engine } = newInstance<Person>({ data: people(5), columns: [...columns.slice(0, 3), { ...columns[3], pinned: 'center' }], 'aria-label': 'People' }, ':hs3:');
    const snapshot = engine.getSnapshot().columns;
    // Columns of 100 px, 250 px of center, the fixed column stuck to the end: the heading ends at 300 of 150.
    assert.equal(revealPastFixed(snapshot, createColumnMetrics([100, 100, 100, 100]), 1, 200, 50, 0, 250), 100);
    assert.equal(revealPastFixed(snapshot, createColumnMetrics([100, 100, 100, 100]), 1, 100, 0, 0, 250), 50);
  });

  it('a rendered column range that cuts a heading grows to the whole heading', () => {
    const snapshot = make().engine.getSnapshot().columns;
    assert.deepEqual(wholeHeadings(snapshot, 2, 4), [1, 4]);
    assert.deepEqual(wholeHeadings(snapshot, 0, 2), [0, 3]);
    assert.deepEqual(wholeHeadings(snapshot, 3, 4), [3, 4]);
  });
});
