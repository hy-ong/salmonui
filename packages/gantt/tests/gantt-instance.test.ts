import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createGanttApi } from '../dist/gantt/api.js';
import { buildColumns } from '../dist/gantt/columns.js';
import { GanttInstance } from '../dist/gantt/instance.js';
import { createScale, tierCells } from '../dist/internal/timeline/scale.js';

// GanttInstance behaviour behind the chart interactions (packages/react/src/
// gantt/instance.ts, columns.tsx): a taskbar dropped on another row keeps its
// duration, a re-created `timeline` object with the same tiers keeps the zoom,
// and remote rows show the computed start and finish in the grid.

type Row = Record<string, unknown>;

const ROWS: Row[] = [
  { id: 1, title: 'Plan', parentId: null },
  { id: 2, title: 'Scope', start: '2027-03-01', duration: 3, parentId: 1 },
  { id: 3, title: 'Estimate', duration: 2, predecessors: '2FS', parentId: 1 },
  { id: 4, title: 'Other', parentId: null },
  { id: 5, title: 'Review', start: '2027-03-01', duration: 1, parentId: 4 },
];

const make = (props: Row = {}) => new GanttInstance<Row>({ data: ROWS.map((r) => ({ ...r })), taskFields: { parentId: 'parentId' }, timeZone: 'UTC', ...props } as never);

describe('GanttInstance', () => {
  it('a task dropped on another row keeps its duration', () => {
    const g = make({ editing: { taskbarDragBetweenRows: true } });
    const before = g.formatDuration('2');
    assert.equal(before, '3 days');
    const s = g.engine.getSchedule('2')!;
    const day = 24 * 3_600_000;
    const r = g.dropOnRow('2', { key: '5', group: undefined }, undefined, { start: (s.start as number) + 2 * day, end: (s.end as number) + 2 * day }, 'pointer');
    assert.equal(r.status, 'applied');
    assert.equal(g.formatDuration('2'), before);
    assert.equal(g.engine.getTask('2')!.parentId, '4');
  });

  it('durations show the locale decimals and digits and parse back', () => {
    const data = [{ id: 1, title: 'A', start: '2027-03-01', duration: 1.5 }];
    for (const [locale, text] of [['en-US', '1.5 days'], ['de', '1,5 days'], ['fa', '۱٫۵ days'], ['ar-EG', '١٫٥ days']] as const) {
      const g = make({ data, locale });
      assert.equal(g.formatDuration('1'), text);
      for (const typed of [text, '1.5 days', '1,5d']) assert.deepEqual(g.parseDuration(typed), { value: 1.5, unit: 'day' }, `${locale} ${typed}`);
    }
  });

  it('a new timeline object with the same tiers keeps the zoom; other tiers reset it', () => {
    const g = make({ timeline: { mode: 'week', unitWidth: 33 } });
    const initial = g.zoomIndex;
    g.applyZoom(initial + 1, 'api');
    const zoomed = g.zoomIndex;
    assert.notEqual(zoomed, initial);
    g.syncProps({ ...g.props, timeline: { mode: 'week', unitWidth: 33 } } as never);
    assert.equal(g.zoomIndex, zoomed);
    g.syncProps({ ...g.props, timeline: { mode: 'week', unitWidth: 50 } } as never);
    assert.equal(g.level.unitWidth, 50);
  });

  it('remote rows: the start and finish columns read the computed dates', () => {
    const source = { mode: 'remote', read: () => ({ rows: ROWS, totalRowCount: ROWS.length }) };
    const g = new GanttInstance<Row>({ data: source as never, taskFields: { parentId: 'parentId' }, timeZone: 'UTC' } as never);
    const raw = ROWS.map((r) => ({ ...r }));
    const before = g.adopted;
    g.adoptRemoteRows(raw, (r: Row) => (r['parentId'] === null ? null : String(r['parentId'])));
    assert.equal(g.adopted, before + 1);
    const columns = buildColumns(g, { ...g.props, columns: ['title', 'start', 'end'] } as never);
    const start = columns.find((c) => c.field === 'start')!;
    const end = columns.find((c) => c.field === 'end')!;
    // `Estimate` has no start in the source row: the cell shows the scheduled one.
    const estimate = raw[2]!;
    assert.equal(estimate['start'], undefined);
    const value = start.valueGetter!(estimate as never) as Date;
    assert.ok(value instanceof Date);
    assert.equal(value.getTime(), (g.getRow('3') as Row)['start'] instanceof Date ? ((g.getRow('3') as Row)['start'] as Date).getTime() : NaN);
    assert.ok(end.valueGetter!(raw[0] as never) instanceof Date);
    // The setter keeps grid editing on the field.
    assert.deepEqual(start.valueSetter!(estimate as never, 'x' as never), { ...estimate, start: 'x' });
  });

  it('local arrays keep the plain field columns', () => {
    const g = make();
    const start = buildColumns(g, { ...g.props, columns: ['start'] } as never)[0]!;
    assert.equal(start.valueGetter, undefined);
  });

  it('a split and a milestone conversion reach the rows', () => {
    const g = make();
    g.run('split', ['2'], 'api', () => g.engine.splitTask('2', Date.UTC(2027, 2, 2, 8)));
    assert.equal((g.getRow('2')!['segments'] as unknown[]).length, 2);
    g.run('update', ['5'], 'api', () => g.engine.convertToMilestone('5'));
    assert.equal(g.getRow('5')!['milestone'], true);
  });

  it('an edit that raises a conflict keeps its data fields for the choice, and drops them on cancel', () => {
    const edit = () => {
      const g = make();
      assert.equal(g.updateFields('3', { title: 'Renamed', start: '2027-03-01' }, 'keyboard', 'edit').status, 'conflict');
      return g;
    };
    const moved = edit();
    moved.conflict!.apply('move');
    assert.equal(moved.getRow('3')!['title'], 'Renamed');
    const unlinked = edit();
    unlinked.conflict!.apply('removeLink');
    assert.equal(unlinked.getRow('3')!['title'], 'Renamed');
    assert.equal(unlinked.getRow('3')!['predecessors'], '');
    const canceled = edit();
    canceled.conflict!.apply('cancel');
    assert.equal(canceled.getRow('3')!['title'], 'Estimate');
  });

  it('a link that closes a cycle is rejected without events', () => {
    let events = 0;
    const g = make({ onDependencyChange: () => events++, onDataChange: () => events++ });
    assert.equal(g.dependencies('2', [{ id: '3', type: 'fs', lag: 0, lagUnit: 'day' }], 'add', 'api').status, 'rejected');
    assert.equal(events, 0);
  });

  it('deleting or renaming a task rewrites the links of its successors', () => {
    const renamed = make();
    renamed.changeTaskId('2', '20', 'api');
    assert.equal(renamed.getRow('3')!['predecessors'], '20');
    const deleted = make();
    deleted.deleteTasks(['2'], 'api');
    assert.equal(deleted.getRow('3')!['predecessors'], '');
  });

  it('an end picked as a day includes that day', () => {
    const g = make();
    const end = buildColumns(g, { ...g.props, columns: ['end'] } as never)[0]!;
    const row = end.valueSetter!(g.getRow('2') as never, new Date('2027-03-04T00:00:00Z') as never) as Row;
    g.updateFields('2', { end: row['end'] }, 'keyboard', 'edit');
    assert.equal(g.engine.getSchedule('2')!.end, Date.UTC(2027, 2, 4, 17));
    assert.equal(g.engine.getSchedule('2')!.duration, 4);
  });

  it('undo restores data fields', async () => {
    const g = make({ undo: true });
    const off = g.setupHistory(true);
    await import('../dist/internal/timeline/project/history.js');
    await new Promise((r) => setTimeout(r, 0));
    const api = createGanttApi(g, { setSplitterSize: () => {}, openMenu: () => {} });
    api.updateTask('2', { title: 'Renamed' });
    api.undo();
    assert.equal(g.getRow('2')!['title'], 'Scope');
    api.redo();
    assert.equal(g.getRow('2')!['title'], 'Renamed');
    off();
  });

  it('getCriticalTasks does not mark the bars', () => {
    const g = make();
    const api = createGanttApi(g, { setSplitterSize: () => {}, openMenu: () => {} });
    assert.ok(api.getCriticalTasks().length > 0);
    assert.equal(g.critical, null);
  });

  it('cells of several days start on the same days in every scroll window', () => {
    const scale = createScale(Date.UTC(2027, 2, 1), Date.UTC(2027, 5, 1), { level: -1, top: { unit: 'month', count: 1 }, bottom: { unit: 'day', count: 2 }, unitWidth: 33 });
    const all = new Set(tierCells(scale, scale.level.bottom, 0, scale.width).map((c) => c.start));
    for (const from of [340, 360]) assert.ok(tierCells(scale, scale.level.bottom, from, from + 200).every((c) => all.has(c.start)), `window at ${from}`);
  });
});
