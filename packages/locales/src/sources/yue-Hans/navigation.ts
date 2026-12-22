// Cantonese (Simplified, Guangdong) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: '分页',
  firstPage: '第一页',
  previousPage: '上一页',
  nextPage: '下一页',
  lastPage: '最后一页',
  previousPages: '前面嘅页',
  nextPages: '后面嘅页',
  pageButton: '第 {page} 页',
  pageLabel: '',
  pagerInfo: '第 {page} 页，一共 {pageCount} 页',
  pagerInfoUnknown: '第 {page} 页',
  pagerItems: '（{count} 个项目）',
  pageSize: '每页项目数',
  allItems: '全部',
  goToPage: '跳去页码',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: '面包屑导航',
  ellipsis: '显示收埋咗嘅路径',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: '轮播',
  slide: '幻灯片',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}，第 ${index} 张，一共 ${total} 张` : `第 ${index} 张，一共 ${total} 张`),
  previous: '上一张幻灯片',
  next: '下一张幻灯片',
  play: '开始自动播放',
  pause: '停止自动播放',
  indicators: '拣要显示嘅幻灯片',
  indicator: (index: number, _total: number, label?: string): string => (label ? `第 ${index} 张幻灯片：${label}` : `第 ${index} 张幻灯片`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: '侧边栏',
  toggle: '显示／隐藏侧边栏',
  collapse: '收埋侧边栏',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: '可以唔填',
  invalid: '错误',
  completed: '完成咗',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: '向后滚动标签页',
  scrollForward: '向前滚动标签页',
  moreTabs: '更多标签页',
  close: '关闭',
  addTab: '新增标签页',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: '更多',
  scrollBack: '向后滚动',
  scrollForward: '向前滚动',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: '加载紧…',
  loadError: '加载唔到',
  retry: '再试',
  rename: '将 {label} 改名',
  moved: { '=1': '移动咗 {label}', other: '移动咗 {count} 个项目' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: '主菜单',
});
