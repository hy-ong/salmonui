// ja text of the @salmonui/overlays families (see ../ja.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'OK',
  cancel: 'キャンセル',
  loading: '読み込み中',
  error: 'エラーが発生しました。もう一度お試しください。',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: '前へ',
  next: '次へ',
  finish: '完了',
  close: '閉じる',
});
