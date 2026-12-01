// Central Kurdish (Sorani) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'پەڕەبەندی',
  firstPage: 'یەکەم پەڕە',
  previousPage: 'پەڕەی پێشوو',
  nextPage: 'پەڕەی داھاتوو',
  lastPage: 'دوایین پەڕە',
  previousPages: 'پەڕەکانی پێشوو',
  nextPages: 'پەڕەکانی داھاتوو',
  pageButton: 'پەڕەی {page}',
  pageLabel: '',
  pagerInfo: '{page} لە {pageCount} پەڕە',
  pagerInfoUnknown: 'پەڕەی {page}',
  pagerItems: '({count} بڕگە)',
  pageSize: 'بڕگە لە ھەر پەڕەیەکدا',
  allItems: 'ھەموو',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ڕێنیشاندەر',
  ellipsis: 'پیشاندانی ئاستە شاراوەکان',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'سلایدنما',
  slide: 'سلاید',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}، ${index} لە ${total}` : `${index} لە ${total}`),
  previous: 'سلایدی پێشوو',
  next: 'سلایدی داھاتوو',
  play: 'دەستپێکردنی پیشاندانی خۆکار',
  pause: 'وەستاندنی پیشاندانی خۆکار',
  indicators: 'ھەڵبژاردنی سلاید بۆ پیشاندان',
  indicator: (index: number, _total: number, label?: string): string => (label ? `سلایدی ${index}: ${label}` : `سلایدی ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'تەنیشت',
  toggle: 'پیشاندان یان شاردنەوەی تەنیشت',
  collapse: 'داخستنی تەنیشت',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ئارەزوومەندانە',
  invalid: 'ھەڵە',
  completed: 'تەواوبوو',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'خشاندنی تابەکان بۆ دواوە',
  scrollForward: 'خشاندنی تابەکان بۆ پێشەوە',
  moreTabs: 'تابی زیاتر',
  close: 'داخستن',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'زیاتر',
  scrollBack: 'خشاندن بۆ دواوە',
  scrollForward: 'خشاندن بۆ پێشەوە',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'بار دەکرێت…',
  loadError: 'بارکردن سەرنەکەوت',
  retry: 'دووبارە ھەوڵدانەوە',
  rename: 'گۆڕینی ناوی {label}',
  moved: { one: '{label} گوازرایەوە', other: '{count} بڕگە گوازرانەوە' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'سەرەکی',
});
