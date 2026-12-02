import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { LocaleProvider } from '@salmonui/core/locale';
import { zhHant } from '@salmonui/locales/zh-Hant';
import { Button } from '@salmonui/buttons/button';
import { Menu, MenuItem, Menubar, MenubarItem, MenubarMenu, SplitButton } from '@salmonui/buttons/menu';
import { Tag, TagGroup } from '@salmonui/buttons/tag-group';

// Every buttons family reads the nearest LocaleProvider:
// the zh-Hant pack reaches the markup, and a component's own
// `localeText` still wins over the provider. ContextMenu's label is on its
// popup, which renders only after a right-click.

const zh = (el: ReactElement): string => renderToString(h(LocaleProvider, { locale: 'zh-Hant', localeText: zhHant }, el));

describe('buttons families under LocaleProvider', () => {
  it('button and splitButton: provider text under the own props', () => {
    const save = (props: Record<string, unknown>) => h(Button, { loading: true, ...props }, 'Save');
    assert.match(renderToString(save({})), /> Loading</);
    assert.match(zh(save({})), /> 載入中</);
    assert.match(zh(save({ loadingLabel: 'Saving' })), /> Saving</);
    const split = (props: Record<string, unknown>) => h(SplitButton, { items: [], ...props }, 'Save');
    assert.match(renderToString(split({})), /aria-label="More options"/);
    assert.match(zh(split({})), /aria-label="更多選項"/);
    assert.match(zh(split({ menuLabel: 'Save as' })), /aria-label="Save as"/);
  });

  it('menubar', () => {
    const bar = (props: Record<string, unknown>) => h(Menubar, { 'aria-label': 'Editor', overflow: 'scroll', ...props }, h(MenubarMenu, { value: 'file', label: 'File' }, h(Menu, null, h(MenuItem, { id: 'new' }, 'New'))), h(MenubarItem, { id: 'save' }, 'Save'));
    const html = zh(bar({}));
    assert.match(html, /title="向後捲動"/);
    assert.match(html, /title="向前捲動"/);
    assert.match(zh(bar({ localeText: { scrollForward: 'Next' } })), /title="Next"/);
  });

  it('tagGroup: the function-valued remove label', () => {
    const tags = (props: Record<string, unknown>) => h(TagGroup, { 'aria-label': 'Labels', onRemove: () => {}, ...props }, h(Tag, { value: 'a' }, 'Design'));
    assert.match(zh(tags({})), /aria-label="移除 Design"/);
    assert.match(zh(tags({ localeText: { remove: (label: string) => `Drop ${label}` } })), /aria-label="Drop Design"/);
  });
});
