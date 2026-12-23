import assert from 'node:assert/strict';
import { it } from 'node:test';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { useToast } from '@salmonui/notifications/toast';
import { AppProvider } from '@salmonui/overlays/app';
import { useConfirm } from '@salmonui/overlays/dialog';

it('AppProvider hosts the toast region and the dialog queue for the hooks below it', () => {
  function Page(): string {
    return `${typeof useToast().success} ${typeof useConfirm()}`;
  }
  const html = renderToString(h(AppProvider, { toaster: { placement: 'topEnd' } }, h(Page)));
  assert.match(html, /function function/);
  assert.match(html, /class="salmon-toaster"[^>]*data-placement="topEnd"/);
});
