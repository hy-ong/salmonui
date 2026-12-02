import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { LocaleProvider } from '@salmonui/core/locale';
import { zhHant } from '@salmonui/locales/zh-Hant';
import { Gantt } from '@salmonui/gantt';

// The Gantt reads the nearest LocaleProvider: the
// zh-Hant text and locale reach the columns and the chart; its own
// `localeText` / `locale` still win.

const tasks = [
  { id: 1, title: 'Project', parentId: null },
  { id: 2, title: 'Design', start: '2026-03-02', duration: 3, progress: 50, parentId: 1 },
];
const gantt = (props: Record<string, unknown> = {}): ReactElement => h(Gantt as never, { data: tasks, taskFields: { parentId: 'parentId' }, timeZone: 'UTC', id: 'g', ...props });
const zh = (el: ReactElement): string => renderToString(h(LocaleProvider, { locale: 'zh-Hant', localeText: zhHant }, el));

describe('gantt under LocaleProvider', () => {
  it('provider text and locale; own localeText and locale win', () => {
    const html = zh(gantt());
    assert.match(html, /任務名稱/);
    assert.match(html, /已完成 50%/);
    assert.doesNotMatch(html, /Task name/);
    const own = zh(gantt({ locale: 'en-US', localeText: { columnTitle: 'Name' } }));
    assert.match(own, />Name</);
    assert.match(own, /工期/);
    assert.match(own, /Mar 2, 2026/);
  });

  it('task bar names join through messages', () => {
    const data = [{ id: 1, title: 'A', start: '2026-03-02', duration: 1 }, { id: 2, title: 'B', duration: 1, predecessors: '1FS' }];
    assert.match(renderToString(gantt({ data, criticalPath: true })), /B, [^"]*% complete, depends on 1, critical"/);
    assert.match(zh(gantt({ data, criticalPath: true })), /B，[^"]*%，相依於 1，關鍵"/);
  });

  it('the grid and the chart are Gregorian by default in th and fa; -u-ca- and dateFormat.calendar still apply', () => {
    const html = (props: Record<string, unknown>): string => renderToString(gantt(props));
    assert.match(html({ locale: 'th-TH' }), /2026/);
    assert.doesNotMatch(html({ locale: 'th-TH' }), /2569/);
    assert.doesNotMatch(html({ locale: 'fa-IR' }), /۱۴۰[45]/);
    assert.match(html({ locale: 'th-TH-u-ca-buddhist' }), /2569/);
    assert.match(html({ locale: 'th-TH', dateFormat: { dateStyle: 'medium', calendar: 'buddhist' } }), /2569/);
  });
});
