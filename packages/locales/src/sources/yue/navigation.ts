// Cantonese (Traditional, Hong Kong) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: '分頁',
  firstPage: '第一頁',
  previousPage: '上一頁',
  nextPage: '下一頁',
  lastPage: '最後一頁',
  previousPages: '前面嘅頁',
  nextPages: '後面嘅頁',
  pageButton: '第 {page} 頁',
  pageLabel: '',
  pagerInfo: '第 {page} 頁，總共 {pageCount} 頁',
  pagerInfoUnknown: '第 {page} 頁',
  pagerItems: '（{count} 個項目）',
  pageSize: '每頁項目數',
  allItems: '全部',
  goToPage: '跳去頁碼',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: '導覽路徑',
  ellipsis: '顯示收埋咗嘅導覽路徑',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: '輪播',
  slide: '投影片',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}，第 ${index} 張，總共 ${total} 張` : `第 ${index} 張，總共 ${total} 張`),
  previous: '上一張投影片',
  next: '下一張投影片',
  play: '開始自動播放投影片',
  pause: '停止自動播放投影片',
  indicators: '揀要顯示嘅投影片',
  indicator: (index: number, _total: number, label?: string): string => (label ? `第 ${index} 張投影片：${label}` : `第 ${index} 張投影片`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: '側邊欄',
  toggle: '開關側邊欄',
  collapse: '收埋側邊欄',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: '可以唔填',
  invalid: '錯誤',
  completed: '完成咗',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: '向後捲動分頁標籤',
  scrollForward: '向前捲動分頁標籤',
  moreTabs: '更多分頁標籤',
  close: '關閉',
  addTab: '新增分頁標籤',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: '更多',
  scrollBack: '向後捲動',
  scrollForward: '向前捲動',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: '載入緊…',
  loadError: '載入唔到',
  retry: '再試',
  rename: '將 {label} 改名',
  moved: { '=1': '移動咗 {label}', other: '移動咗 {count} 個項目' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: '主選單',
});
