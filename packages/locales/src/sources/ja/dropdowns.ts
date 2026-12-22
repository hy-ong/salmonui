// ja text of the @salmonui/dropdowns families (see ../ja.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: '結果が見つかりません',
  noData: '選択肢がありません',
  loading: '読み込み中…',
  loadError: 'リクエストに失敗しました',
  retry: '再試行',
  selectAll: 'すべて選択',
  deselectAll: 'すべて選択解除',
  clear: 'クリア',
  removeValue: (label: string): string => `${label} を削除`,
  selectedCount: (count: number): string => `${count} 件を選択中`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? '結果がありません' : `${count} 件の結果`),
  limitReached: (max: number): string => `選択できる上限の ${max} 件に達しました`,
  search: '検索',
  close: '閉じる',
  toggle: '選択肢を表示',
  selectedValues: '選択した値',
  create: (text: string): string => `「${text}」を追加`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: '読み込み中…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: '項目がありません',
  noResults: '一致する項目がありません',
  loading: '読み込み中…',
  loadError: '項目を読み込めませんでした',
  retry: '再試行',
  searchLabel: '検索',
  selectAll: 'すべて選択',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: '結果がありません', other: '{count} 件の結果' }),
  selectionLimit: '選択できる上限の {max} 件に達しました',
  moved: '{label} を {count} 件中 {position} 番目に移動しました',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: '候補',
  noResults: '結果がありません',
  loading: '読み込み中…',
  loadError: '候補を読み込めませんでした',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: '選択可能',
  targetList: '選択済み',
  moveToTarget: '選択済みに移動',
  moveToSource: '選択可能に戻す',
  remove: '{label} を削除',
  selectAll: 'すべて選択',
  searchLabel: '検索',
  noData: '項目がありません',
  noResults: '一致する項目がありません',
  previousPage: '前のページ',
  nextPage: '次のページ',
});
