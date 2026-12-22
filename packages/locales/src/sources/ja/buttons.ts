// ja text of the @salmonui/buttons families (see ../ja.ts).

import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: '読み込み中',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'その他のオプション',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'コンテキストメニュー',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: '前へスクロール',
  scrollForward: '次へスクロール',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `${label} を削除`,
});

export const backToTop: LocalePack['backToTop'] = /* @__PURE__ */ Object.freeze({
  label: 'ページの先頭へ戻る',
});
