// Cantonese (Simplified, Guangdong) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: '搵唔到结果',
  noData: '冇选项',
  loading: '加载紧…',
  loadError: '请求失败咗',
  retry: '再试',
  selectAll: '全选',
  deselectAll: '全部唔拣',
  clear: '清除',
  removeValue: (label: string): string => `移除 ${label}`,
  selectedCount: (count: number): string => `拣咗 ${count} 个项目`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? '冇结果' : `有 ${count} 个结果`),
  limitReached: (max: number): string => `最多只可以拣 ${max} 个，已经拣够`,
  search: '搜索',
  close: '关闭',
  toggle: '显示选项',
  selectedValues: '拣咗嘅值',
  create: (text: string): string => `新增“${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: '加载紧…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: '冇项目',
  noResults: '搵唔到匹配嘅项目',
  loading: '加载紧…',
  loadError: '加载唔到项目',
  retry: '再试',
  searchLabel: '搜索',
  selectAll: '全选',
  resultCount: { zero: '冇结果', other: '有 {count} 个结果' },
  selectionLimit: '最多只可以拣 {max} 个，已经拣够',
  moved: '{label} 移咗去第 {position} 个位置，一共 {count} 个',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: '建议',
  noResults: '冇结果',
  loading: '加载紧…',
  loadError: '加载唔到建议',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: '可以拣',
  targetList: '已拣',
  moveToTarget: '移去已拣',
  moveToSource: '移返去可以拣',
  remove: '移除 {label}',
  selectAll: '全选',
  searchLabel: '搜索',
  noData: '冇项目',
  noResults: '搵唔到匹配嘅项目',
  previousPage: '上一页',
  nextPage: '下一页',
});
