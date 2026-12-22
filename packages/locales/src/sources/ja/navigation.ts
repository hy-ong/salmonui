// ja text of the @salmonui/navigation families (see ../ja.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ページ送り',
  firstPage: '最初のページ',
  previousPage: '前のページ',
  nextPage: '次のページ',
  lastPage: '最後のページ',
  previousPages: '前のページ群',
  nextPages: '次のページ群',
  pageButton: '{page} ページ',
  pageLabel: '',
  pagerInfo: '{pageCount} ページ中 {page} ページ',
  pagerInfoUnknown: '{page} ページ',
  pagerItems: '（全 {count} 件）',
  pageSize: '表示件数',
  allItems: 'すべて',
  goToPage: 'ページへ移動',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'パンくずリスト',
  ellipsis: '非表示のパンくずリストを表示',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'カルーセル',
  slide: 'スライド',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}、${total} 枚中 ${index} 枚目` : `${total} 枚中 ${index} 枚目`),
  previous: '前のスライド',
  next: '次のスライド',
  play: '自動再生を開始',
  pause: '自動再生を停止',
  indicators: '表示するスライドを選択',
  indicator: (index: number, _total: number, label?: string): string => (label ? `スライド ${index}：${label}` : `スライド ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'サイドバー',
  toggle: 'サイドバーの表示を切り替え',
  collapse: 'サイドバーを折りたたむ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: '任意',
  invalid: 'エラー',
  completed: '完了',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'タブを前へスクロール',
  scrollForward: 'タブを次へスクロール',
  moreTabs: 'その他のタブ',
  close: '閉じる',
  addTab: 'タブを追加',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'その他',
  scrollBack: '前へスクロール',
  scrollForward: '次へスクロール',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: '読み込み中…',
  loadError: '読み込みに失敗しました',
  retry: '再試行',
  rename: '{label} の名前を変更',
  moved: { '=1': '{label} を移動しました', other: '{count} 件の項目を移動しました' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'メインメニュー',
});
