// Cantonese (Traditional, Hong Kong) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: '搵唔到結果',
  noData: '冇選項',
  loading: '載入緊…',
  loadError: '要求失敗咗',
  retry: '再試',
  selectAll: '全部揀晒',
  deselectAll: '全部唔揀',
  clear: '清除',
  removeValue: (label: string): string => `移除 ${label}`,
  selectedCount: (count: number): string => `揀咗 ${count} 個項目`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? '冇結果' : `有 ${count} 個結果`),
  limitReached: (max: number): string => `最多只可以揀 ${max} 個，已經揀夠`,
  search: '搜尋',
  close: '關閉',
  toggle: '顯示選項',
  selectedValues: '揀咗嘅值',
  create: (text: string): string => `新增「${text}」`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: '載入緊…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: '冇項目',
  noResults: '搵唔到相符嘅項目',
  loading: '載入緊…',
  loadError: '載入唔到項目',
  retry: '再試',
  searchLabel: '搜尋',
  selectAll: '全部揀晒',
  resultCount: { zero: '冇結果', other: '有 {count} 個結果' },
  selectionLimit: '最多只可以揀 {max} 個，已經揀夠',
  moved: '{label} 移咗去第 {position} 個位置，總共 {count} 個',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: '建議',
  noResults: '冇結果',
  loading: '載入緊…',
  loadError: '載入唔到建議',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: '可以揀',
  targetList: '已揀',
  moveToTarget: '移去已揀',
  moveToSource: '移返去可以揀',
  remove: '移除 {label}',
  selectAll: '全部揀晒',
  searchLabel: '搜尋',
  noData: '冇項目',
  noResults: '搵唔到相符嘅項目',
  previousPage: '上一頁',
  nextPage: '下一頁',
});
