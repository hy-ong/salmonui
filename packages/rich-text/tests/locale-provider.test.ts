// LocaleProvider: RichTextEditor and BlockEditor read the provider's
// catalog entry under their own `localeText` (own keys win).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { LocaleProvider } from '@salmonui/core/locale';
import { zhHant } from '@salmonui/locales/zh-Hant';
import { BlockEditor, RICH_TEXT_EDITOR_DEFAULT_LOCALE_TEXT, RichTextEditor, type RichTextEditorLocaleText } from '@salmonui/rich-text';
import { defaultPickers } from '../dist/react/items.js';

const zh = (child: ReactElement): string => renderToString(h(LocaleProvider, { locale: 'zh-Hant', localeText: zhHant }, child));

describe('rich-text locale provider', () => {
  it('RichTextEditor shows the provider text; its own localeText wins', () => {
    const html = zh(h(RichTextEditor, { toolbar: ['bold', 'italic'] }));
    assert.match(html, /aria-label="格式化文字編輯器"/);
    assert.match(html, /aria-label="格式設定"/);
    const own = zh(h(RichTextEditor, { toolbar: ['bold'], localeText: { content: 'Mine' } }));
    assert.match(own, /aria-label="Mine"/);
    assert.match(own, /aria-label="格式設定"/);
  });

  it('BlockEditor shows the provider text; its own localeText wins', () => {
    assert.match(zh(h(BlockEditor, {})), /aria-label="編輯器"/);
    assert.match(zh(h(BlockEditor, { localeText: { editor: 'Mine' } })), /aria-label="Mine"/);
  });

  it('the count takes plural forms of the provider locale; strings and the English default are unchanged', () => {
    const count = (length: number, own?: Partial<RichTextEditorLocaleText>, text: Partial<RichTextEditorLocaleText> = {}): string => {
      const editor = h(RichTextEditor, { defaultValue: `<p>${'x'.repeat(length)}</p>`, toolbar: false, showCount: true, ...(own ? { localeText: own } : {}) });
      const html = renderToString(h(LocaleProvider, { locale: 'ru', localeText: { richTextEditor: text } }, editor));
      return /__count">([^<]*)</.exec(html)![1]!;
    };
    const characters = { one: '{count} one', few: '{count} few', many: '{count} many', other: '{count} other' };
    assert.deepEqual([1, 2, 5, 21].map((n) => count(n, undefined, { characters })), ['1 one', '2 few', '5 many', '21 one']);
    assert.equal(count(2, { characters: 'own {count}' }, { characters }), 'own 2');
    assert.equal(count(1), '1 characters');
  });

  it('the default color and font names come from the text; the document values do not', () => {
    const english = defaultPickers(RICH_TEXT_EDITOR_DEFAULT_LOCALE_TEXT);
    assert.deepEqual(english.colors.map((c) => c.label), ['Black', 'Gray', 'Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Purple']);
    assert.deepEqual(english.fontFamilies.map((f) => f.label), ['Sans serif', 'Serif', 'Monospace']);
    const chinese = defaultPickers(zhHant.richTextEditor);
    assert.deepEqual(chinese.colors[2], { label: '紅色', value: '#dc2626' });
    assert.deepEqual(chinese.fontFamilies[1], { label: '襯線', value: 'Georgia, serif' });
  });
});
