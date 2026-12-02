import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement, type ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { LocaleProvider } from '@salmonui/core/locale';
import { zhHant } from '@salmonui/locales/zh-Hant';
import { Kanban, KANBAN_DEFAULT_LOCALE_TEXT, type KanbanProps } from '@salmonui/kanban';
import { formatKanbanCell, formatKanbanLane } from '../dist/kanban/locale.js';

// The Kanban reads the nearest LocaleProvider; its
// own `localeText` still wins.

type Task = { id: number; title: string; status: string };
const base: KanbanProps<Task> = {
  data: [
    { id: 1, title: 'Write spec', status: 'todo' },
    { id: 2, title: 'Ship', status: 'done' },
  ],
  getCardId: (t) => t.id,
  columnField: 'status',
  columns: [
    { key: 'todo', header: 'To do', addButton: true, collapsible: true },
    { key: 'done', header: 'Done' },
  ],
  card: { headerField: 'title' },
  'aria-label': 'Tasks',
};
const board = (props: Partial<KanbanProps<Task>> = {}): ReactElement => h(Kanban as (p: KanbanProps<Task>) => ReactNode, { ...base, ...props } as KanbanProps<Task>);
const zh = (el: ReactElement): string => renderToString(h(LocaleProvider, { locale: 'zh-Hant', localeText: zhHant }, el));

describe('kanban under LocaleProvider', () => {
  it('provider text; own localeText wins', () => {
    const html = zh(board());
    assert.match(html, /aria-roledescription="看板"/);
    assert.match(html, /新增卡片/);
    assert.match(html, /收合 To do/);
    const own = zh(board({ localeText: { board: 'Board!' } }));
    assert.match(own, /aria-roledescription="Board!"/);
    assert.match(own, /收合 To do/);
  });

  it('plural forms follow the locale prop, then the provider; a plain string still works', () => {
    const count = { one: '{count} карточка', few: '{count} карточки', many: '{count} карточек', other: '{count} карточки' };
    const tasks = Array.from({ length: 5 }, (_, id) => ({ id, title: `T${id}`, status: id < 2 ? 'todo' : 'done' }));
    const ru = (el: ReactElement): string => renderToString(h(LocaleProvider, { locale: 'ru', localeText: { kanban: { count } } }, el));
    assert.match(ru(board({ data: tasks })), /aria-label="2 карточки"/);
    assert.match(ru(board()), /aria-label="1 карточка"/);
    // Five is `many` in Russian and `other` in English.
    assert.match(ru(board({ data: Array.from({ length: 5 }, (_, id) => ({ id, title: 'T', status: 'todo' })), localeText: { count: { many: 'many', other: 'other' } } })), /aria-label="many"/);
    assert.match(ru(board({ data: Array.from({ length: 5 }, (_, id) => ({ id, title: 'T', status: 'todo' })), locale: 'en', localeText: { count: { many: 'many', other: 'other' } } })), /aria-label="other"/);
    assert.match(ru(board({ localeText: { count: 'Всего: {count}' } })), /aria-label="Всего: 1"/);
    assert.match(renderToString(board()), /aria-label="1 cards"/);
  });

  it('position: one message with the ", lane" value, or a sentence with and without a lane', () => {
    const params = { column: 'Done', index: 2, count: 3 };
    const format = (message: Parameters<typeof formatKanbanLane>[0], lane: string | null) => formatKanbanLane(message, lane, params, { lane: lane === null ? '' : `, ${lane}` });
    assert.equal(format(KANBAN_DEFAULT_LOCALE_TEXT.position, 'Ann'), 'Done, Ann, position 2 of 3');
    assert.equal(format(KANBAN_DEFAULT_LOCALE_TEXT.position, null), 'Done, position 2 of 3');
    assert.equal(format('{index}/{count} {column}{lane}', 'Ann'), '2/3 Done, Ann');
    assert.equal(format(zhHant.kanban.position, 'Ann'), 'Done，Ann，第 2 個，共 3 個');
    assert.equal(format(zhHant.kanban.position, null), 'Done，第 2 個，共 3 個');
  });

  it('cell and add button names: whole sentences, with custom count and addCard texts still used', () => {
    const lanes: Partial<KanbanProps<Task>> = { swimlanes: { field: 'title' }, columnGroups: [{ header: 'Open', columns: ['todo'] }] };
    // Cells are named by the text of their visually hidden row header, add buttons by `aria-label`.
    const has = (html: string, ...names: string[]) => names.forEach((name) => assert.ok(html.includes(`>${name}<`) || html.includes(`aria-label="${name}"`), name));
    const english = renderToString(board(lanes));
    has(english, 'Open: To do, Write spec, 1 cards', 'Done, Ship, 1 cards', 'Add card to To do, Write spec');
    has(renderToString(board()), 'To do, 1 cards', 'Add card to To do');
    has(zh(board(lanes)), 'Open：To do，Write spec，1 張卡片', 'Done，Ship，1 張卡片', '新增卡片至 To do，Write spec');
    has(zh(board()), 'To do，1 張卡片', '新增卡片至 To do');
    has(zh(board({ ...lanes, localeText: { count: '{count} pcs', addCard: 'New: {column}' } })), 'Done，Ship，1 pcs', 'New: To do, Write spec');
    // Empty parts are left out, as before.
    assert.equal(formatKanbanCell(KANBAN_DEFAULT_LOCALE_TEXT, '', '', 'Ann', 2), 'Ann, 2 cards');
    assert.equal(formatKanbanCell({ ...KANBAN_DEFAULT_LOCALE_TEXT, count: '' }, 'Open', 'To do', 'Ann', 2), 'Open: To do, Ann');
  });
});
