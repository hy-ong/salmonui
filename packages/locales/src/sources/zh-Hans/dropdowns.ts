// zh-CN text of the @salmonui/dropdowns families (see ../zh-CN.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: '未找到结果',
  noData: '没有选项',
  loading: '加载中…',
  loadError: '请求失败',
  retry: '重试',
  selectAll: '全选',
  deselectAll: '取消全选',
  clear: '清除',
  removeValue: (label: string): string => `移除 ${label}`,
  selectedCount: (count: number): string => `已选择 ${count} 项`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? '没有结果' : `${count} 条结果`),
  limitReached: (max: number): string => `已达到选择上限 ${max} 项`,
  search: '搜索',
  close: '关闭',
  toggle: '显示选项',
  selectedValues: '已选择的值',
  create: (text: string): string => `新增“${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: '加载中…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: '没有项目',
  noResults: '未找到匹配项',
  loading: '加载中…',
  loadError: '无法加载项目',
  retry: '重试',
  searchLabel: '搜索',
  selectAll: '全选',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: '没有结果', other: '{count} 条结果' }),
  selectionLimit: '已达到选择上限 {max} 项',
  moved: '{label} 已移至第 {position} 个位置，共 {count} 个',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: '建议',
  noResults: '没有结果',
  loading: '加载中…',
  loadError: '无法加载建议',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: '可选',
  targetList: '已选',
  moveToTarget: '移到已选',
  moveToSource: '移回可选',
  remove: '移除 {label}',
  selectAll: '全选',
  searchLabel: '搜索',
  noData: '没有项目',
  noResults: '未找到匹配项',
  previousPage: '上一页',
  nextPage: '下一页',
});
