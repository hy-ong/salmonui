import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement, type ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { LocaleProvider } from '@salmonui/core/locale';
import { zhTW } from '@salmonui/core/locale/zh-TW';
import { Kanban, KANBAN_DEFAULT_LOCALE_TEXT, type KanbanProps } from '@salmonui/kanban';
import { formatKanbanPosition } from '../dist/kanban/locale.js';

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
const zh = (el: ReactElement): string => renderToString(h(LocaleProvider, { locale: 'zh-TW', localeText: zhTW }, el));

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
    assert.equal(formatKanbanPosition(KANBAN_DEFAULT_LOCALE_TEXT.position, 'Ann', params), 'Done, Ann, position 2 of 3');
    assert.equal(formatKanbanPosition(KANBAN_DEFAULT_LOCALE_TEXT.position, null, params), 'Done, position 2 of 3');
    assert.equal(formatKanbanPosition('{index}/{count} {column}{lane}', 'Ann', params), '2/3 Done, Ann');
    assert.equal(formatKanbanPosition(zhTW.kanban.position, 'Ann', params), 'Done，Ann，第 2 個，共 3 個');
    assert.equal(formatKanbanPosition(zhTW.kanban.position, null, params), 'Done，第 2 個，共 3 個');
  });
});
