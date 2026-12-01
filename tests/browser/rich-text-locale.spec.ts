import { expect, test, type Page } from '@playwright/test';
import { collectProblems, DEV_URL } from './helpers.ts';

// Switching the LocaleProvider at run time: the text the editors write to the
// DOM themselves (the code language picker, a pending upload, the BlockEditor
// name) follows, on the same view, with the document, selection and undo
// history kept. The editor is mounted next to the one of
// examples/vite-spa/src/rich-text.tsx, with the modules of that dev server.

type Name = 'RichTextEditor' | 'BlockEditor';
interface Probe {
  setLocale(locale: string, text: Record<string, unknown>): void;
  actions: { current: { getHtml(): string; openDialog?(id: string): void } | null };
  changes: number;
  root: HTMLElement;
  content: Element;
  pre: Element;
}
declare global {
  interface Window {
    __probe: Probe;
  }
}

async function mount(page: Page, name: Name, extra: Record<string, unknown> = {}): Promise<void> {
  await page.goto(`${DEV_URL}rich-text.html`);
  await page.waitForFunction(() => (window as unknown as { __rte?: { ready: boolean } }).__rte?.ready === true);
  await page.evaluate(async ([component, own]) => {
    // The exact module URLs the dev server gave the example pages (the same React instance).
    const load = async (source: string, specifier: RegExp) => {
      const url = [...(await (await fetch(source)).text()).matchAll(/from "([^"]+)"/g)].map((m) => m[1]!).find((u) => specifier.test(u));
      if (!url) throw new Error(`${specifier} is not imported by ${source}`);
      const mod = (await import(/* @vite-ignore */ url)) as Record<string, any>;
      return (mod['default'] ?? mod) as Record<string, any>;
    };
    const React = await load('/src/rich-text.tsx', /\/deps\/react\.js/);
    const { createRoot } = await load('/src/rich-text.tsx', /\/deps\/react-dom_client\.js/);
    const editors = await load('/src/rich-text.tsx', /rich-text\/dist\/index\.js/);
    const { LocaleProvider } = await load('/src/locale-zh-tw.tsx', /core\/dist\/locale\.js/);
    const root = document.createElement('div');
    root.id = 'probe';
    document.body.prepend(root);
    const probe = { actions: { current: null }, changes: 0, root } as unknown as Window['__probe'];
    window.__probe = probe;
    const family = component === 'BlockEditor' ? 'blockEditor' : 'richTextEditor';
    const props = {
      actionsRef: probe.actions,
      onChange: () => probe.changes++,
      codeLanguages: [{ value: 'ts', label: 'TypeScript' }],
      onUpload: () => new Promise(() => undefined),
      ...(component === 'BlockEditor'
        ? { defaultValue: [{ id: 'a', type: 'paragraph', content: [{ type: 'text', text: 'Alpha' }] }, { id: 'c', type: 'code', props: { language: 'ts' }, content: [{ type: 'text', text: 'let x;' }] }] }
        : { defaultValue: '<p>Alpha</p><pre><code class="language-ts">let x;</code></pre>' }),
      ...own,
    };
    const App = () => {
      const [scope, setScope] = React['useState']({ locale: 'en-US', text: { editor: 'Provider', content: 'Provider' } as Record<string, unknown> });
      probe.setLocale = (locale, text) => setScope({ locale, text });
      return React['createElement'](LocaleProvider, { locale: scope.locale, localeText: { [family]: scope.text } }, React['createElement'](editors[component], props));
    };
    createRoot(root).render(React['createElement'](App));
  }, [name, extra] as const);
  await expect(page.locator('#probe [contenteditable="true"]').first()).toBeVisible();
}

for (const name of ['RichTextEditor', 'BlockEditor'] as const) {
  test(`${name}: a locale switch updates the engine's text and keeps the view, document, selection and undo`, async ({ page }) => {
    const problems = collectProblems(page);
    await mount(page, name);
    const content = page.locator('#probe .salmon-rich-text-content');
    const select = content.locator('select');
    // The mounted engine keeps the provider's name; the other text is the built-in English.
    await expect.soft(content).toHaveAttribute('aria-label', 'Provider');
    await expect(select).toHaveAttribute('aria-label', 'Code language');
    await expect(select.locator('option').first()).toHaveText('Plain text');

    // One undoable edit, a pending upload and a range selection.
    await content.locator('p').first().click();
    await page.keyboard.press('End');
    await page.keyboard.type('!');
    await page.evaluate(() => {
      const transfer = new DataTransfer();
      transfer.items.add(new File(['x'], 'a.png', { type: 'image/png' }));
      document.querySelector('#probe .salmon-rich-text-content')!.dispatchEvent(new ClipboardEvent('paste', { clipboardData: transfer, bubbles: true, cancelable: true }));
    });
    const uploading = content.locator('.salmon-rich-text__uploading');
    await expect(uploading).toHaveText('Uploading');
    await page.keyboard.press('Home');
    await page.keyboard.press('Shift+ArrowRight');
    await page.keyboard.press('Shift+ArrowRight');
    const before = await page.evaluate(() => {
      const probe = window.__probe;
      probe.content = probe.root.querySelector('.salmon-rich-text-content')!;
      probe.pre = probe.root.querySelector('pre')!;
      return { html: probe.actions.current!.getHtml(), selection: getSelection()!.toString(), changes: probe.changes };
    });
    expect(before.selection).toBe('Al');

    await page.evaluate(() => window.__probe.setLocale('de', { content: 'Inhalt', editor: 'Bearbeiten', codeLanguage: 'Sprache', codePlainText: 'Nur Text', uploading: 'Wird geladen' }));
    await expect.soft(content).toHaveAttribute('aria-label', name === 'BlockEditor' ? 'Bearbeiten' : 'Inhalt');
    await expect.soft(select).toHaveAttribute('aria-label', 'Sprache');
    await expect.soft(select.locator('option').first()).toHaveText('Nur Text');
    await expect.soft(select).toHaveValue('ts');
    await expect.soft(uploading).toHaveText('Wird geladen');
    const after = await page.evaluate(() => {
      const probe = window.__probe;
      return {
        html: probe.actions.current!.getHtml(),
        selection: getSelection()!.toString(),
        changes: probe.changes,
        same: probe.content === probe.root.querySelector('.salmon-rich-text-content') && probe.pre === probe.root.querySelector('pre'),
      };
    });
    expect(after).toEqual({ ...before, same: true });

    // The view stays in sync afterwards: the next edit keeps the text, undo still reaches the first edit.
    await page.keyboard.press('ControlOrMeta+z');
    await expect(content.locator('p').first()).not.toContainText('!');
    await expect.soft(content).toHaveAttribute('aria-label', name === 'BlockEditor' ? 'Bearbeiten' : 'Inhalt');
    await expect.soft(select).toHaveAttribute('aria-label', 'Sprache');

    // The find status is written again in the new language, with its plural form (Russian 2: few).
    if (name === 'RichTextEditor') {
      await page.evaluate(() => window.__probe.actions.current!.openDialog!('findReplace'));
      const dialog = page.getByRole('dialog');
      await dialog.getByLabel('Find', { exact: true }).fill('l');
      await expect(dialog.getByRole('status')).toHaveText('1 of 2');
      await page.evaluate(() => window.__probe.setLocale('ru', { matches: { one: 'one {count}', few: 'few {index}/{count}', many: 'many {count}', other: 'other {count}' } }));
      await expect(dialog.getByRole('status')).toHaveText('few 1/2');
    }
    expect(problems).toEqual([]);
  });
}

test.describe('RichTextEditor emoji text', () => {
  const picker = (page: Page) => page.locator('#probe .salmon-rich-text__emoji');
  const names = (page: Page) => picker(page).locator('[role="option"] .salmon-rich-text__sr');
  const search = (page: Page) => picker(page).getByRole('combobox');
  const open = (page: Page) => page.locator('#probe [data-item-id="emoji"]').click();

  test('translated names and keywords are shown and found next to the English ones; the inserted emoji is the same', async ({ page }) => {
    await mount(page, 'RichTextEditor', { toolbar: ['emoji'], localeText: { emojiText: { rocket: { name: 'Eigene Rakete' } } } });
    await page.locator('#probe p').first().click();
    await open(page);
    await expect(names(page)).toHaveCount(60);
    await expect(names(page).first()).toHaveText('grinning');
    await search(page).fill('lau');
    await expect(names(page)).toHaveText(['laughing', 'joy', 'Eigene Rakete']);
    // Own entries win per emoji and field; the provider's other entries and fields stay. The open picker follows the switch.
    await page.evaluate(() => window.__probe.setLocale('de', { emojiText: { rocket: { name: 'Rakete', keywords: ['Weltraum'] }, tada: { name: 'Konfetti' } } }));
    await search(page).fill('weltr');
    await expect(names(page)).toHaveText(['Eigene Rakete']);
    await search(page).fill('konf');
    await expect(names(page)).toHaveText(['Konfetti']);
    await search(page).fill('birth');
    await expect(names(page)).toHaveText(['cake']);
    await search(page).fill('celeb');
    await expect(names(page)).toHaveText(['Konfetti']);
    const emoji = (await picker(page).locator('[role="option"] [aria-hidden]').textContent())!;
    // Enter that commits an IME composition is not a choice.
    await search(page).evaluate((el) => el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true, cancelable: true })));
    await expect(picker(page)).toBeVisible();
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => window.__probe.actions.current!.getHtml())).toContain(emoji);
    expect(await page.evaluate(() => window.__probe.actions.current!.getHtml())).not.toContain('Konfetti');
  });

  test('the ":" trigger finds translated text with combining marks (Thai)', async ({ page }) => {
    await mount(page, 'RichTextEditor', { toolbar: ['emoji'] });
    await page.evaluate(() => window.__probe.setLocale('th', { emojiText: { grinning: { name: '\u0e22\u0e34\u0e49\u0e21' } } }));
    await page.locator('#probe p').first().click();
    await page.keyboard.press('End');
    await page.keyboard.insertText(' :\u0e22\u0e34\u0e49');
    await expect(page.locator('#probe [data-popup="emojiTrigger"] [role="option"]')).toContainText([':\u0e22\u0e34\u0e49\u0e21:']);
  });

  test('emojiList is shown as it is, without emojiText', async ({ page }) => {
    await mount(page, 'RichTextEditor', { toolbar: ['emoji'], emojiList: [{ emoji: 'R', name: 'rocket' }], localeText: { emojiText: { rocket: { name: 'Rakete' } } } });
    await page.locator('#probe p').first().click();
    await open(page);
    await expect(names(page)).toHaveText(['rocket']);
  });
});
