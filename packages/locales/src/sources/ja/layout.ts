// ja text of the @salmonui/layout families (see ../ja.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'コピー',
  copied: 'コピーしました',
  expand: '展開',
  collapse: '折りたたむ',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'データがありません',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'サイズを変更',
  collapsePane: '折りたたむ',
  expandPane: '展開',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'パネル',
  instructions: 'Enter またはスペースキーでパネルをつかみます。矢印キーで移動、Shift + 矢印キーでサイズ変更、Enter またはスペースキーでドロップ、Esc キーでキャンセルします。',
  grabbed: '{label} をつかみました。{row} 行目、{column} 列目です。',
  moved: '{label} を {row} 行目、{column} 列目に移動しました。',
  resized: '{label} のサイズを {width} × {height} に変更しました。',
  dropped: '{label} を {row} 行目、{column} 列目にドロップしました。',
  cancelled: '{label} を {row} 行目、{column} 列目に戻しました。',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'プレビュー',
  close: '閉じる',
  previous: '前へ',
  next: '次へ',
  zoomIn: '拡大',
  zoomOut: '縮小',
  rotateLeft: '左に回転',
  rotateRight: '右に回転',
  flipHorizontal: '左右反転',
  flipVertical: '上下反転',
  reset: 'リセット',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: '成功',
  error: 'エラー',
  info: '情報',
  warning: '警告',
  notFound: 'ページが見つかりません',
  forbidden: 'アクセスが拒否されました',
  serverError: 'サーバーエラー',
});
