// zh-CN text of the @salmonui/navigation families (see ../zh-CN.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: '分页',
  firstPage: '第一页',
  previousPage: '上一页',
  nextPage: '下一页',
  lastPage: '最后一页',
  previousPages: '前几页',
  nextPages: '后几页',
  pageButton: '第 {page} 页',
  pageLabel: '',
  pagerInfo: '第 {page} 页，共 {pageCount} 页',
  pagerInfoUnknown: '第 {page} 页',
  pagerItems: '（共 {count} 条）',
  pageSize: '每页条数',
  allItems: '全部',
  goToPage: '跳转到页码',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: '导航路径',
  ellipsis: '显示隐藏的导航路径',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: '轮播',
  slide: '幻灯片',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}，第 ${index} 张，共 ${total} 张` : `第 ${index} 张，共 ${total} 张`),
  previous: '上一张',
  next: '下一张',
  play: '开始自动播放',
  pause: '停止自动播放',
  indicators: '选择要显示的幻灯片',
  indicator: (index: number, _total: number, label?: string): string => (label ? `第 ${index} 张：${label}` : `第 ${index} 张`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: '侧边栏',
  toggle: '展开/收起侧边栏',
  collapse: '收起侧边栏',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: '选填',
  invalid: '错误',
  completed: '已完成',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: '向后滚动标签页',
  scrollForward: '向前滚动标签页',
  moreTabs: '更多标签页',
  close: '关闭',
  addTab: '添加标签页',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: '更多',
  scrollBack: '向后滚动',
  scrollForward: '向前滚动',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: '加载中…',
  loadError: '加载失败',
  retry: '重试',
  rename: '重命名 {label}',
  moved: { '=1': '已移动 {label}', other: '已移动 {count} 个项目' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: '主菜单',
});
