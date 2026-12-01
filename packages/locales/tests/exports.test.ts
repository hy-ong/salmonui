// @salmonui/locales export surface. The packs themselves are checked by
// tooling/checks/tests/locale-coverage.test.mjs.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { describeExportSurface } from '../../core/tests/export-surface.ts';
import { mergeFamily } from '../src/merge.ts';

describeExportSurface('@salmonui/locales', {
  './zh-TW': ['zhTW', 'locale', 'pager', 'dataGrid', 'validation', 'dialog'],
});

describe('@salmonui/locales packs', () => {
  it('a delta replaces whole keys over its frozen base', () => {
    const base = Object.freeze({ a: 'base a', forms: Object.freeze({ one: '1', other: '{count}' }) as object });
    const merged = mergeFamily(base, { forms: { other: '{count} rows' } });
    assert.deepEqual(merged, { a: 'base a', forms: { other: '{count} rows' } });
    assert.ok(Object.isFrozen(merged));
    assert.deepEqual(base.forms, { one: '1', other: '{count}' });
  });

  it('zh-TW and zh-Hant share their text', async () => {
    const [tw, hant] = await Promise.all([import('@salmonui/locales/zh-TW'), import('@salmonui/locales/zh-Hant')]);
    assert.equal(tw.zhTW, hant.zhHant);
    assert.deepEqual([tw.locale, hant.locale], ['zh-TW', 'zh-Hant']);
  });

  it('only packs are exported', async () => {
    const load = (specifier: string): Promise<unknown> => import(specifier);
    for (const name of ['sources/en/core', 'merge', 'locale-pack', 'und']) await assert.rejects(load(`@salmonui/locales/${name}`), name);
  });
});
