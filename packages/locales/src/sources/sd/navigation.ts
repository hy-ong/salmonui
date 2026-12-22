// Sindhi (Arabic script) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'صفحن جي چونڊ',
  firstPage: 'پهريون صفحو',
  previousPage: 'پويون صفحو',
  nextPage: 'اڳيون صفحو',
  lastPage: 'آخري صفحو',
  previousPages: 'پويان صفحا',
  nextPages: 'اڳيان صفحا',
  pageButton: 'صفحو {page}',
  pageLabel: '',
  pagerInfo: '{pageCount} مان صفحو {page}',
  pagerInfoUnknown: 'صفحو {page}',
  pagerItems: { one: '({count} آئٽم)', other: '({count} آئٽم)' },
  pageSize: 'في صفحو آئٽم',
  allItems: 'سڀ',
  goToPage: 'صفحي ڏانهن وڃو',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'صفحي جو رستو',
  ellipsis: 'رستي جا لڪل حصا ڏيکاريو',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ڪيروسل',
  slide: 'سلائيڊ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}، ${total} مان ${index}` : `${total} مان ${index}`),
  previous: 'پوئين سلائيڊ',
  next: 'اڳين سلائيڊ',
  play: 'سلائيڊن جي خودڪار نمائش شروع ڪريو',
  pause: 'سلائيڊن جي خودڪار نمائش روڪيو',
  indicators: 'ڏيکارڻ لاءِ سلائيڊ چونڊيو',
  indicator: (index: number, _total: number, label?: string): string => (label ? `سلائيڊ ${index}: ${label}` : `سلائيڊ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'پاسي واري پٽي',
  toggle: 'پاسي واري پٽي ڏيکاريو يا لڪايو',
  collapse: 'پاسي واري پٽي سڪوڙيو',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'اختياري',
  invalid: 'غلطي',
  completed: 'مڪمل',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ٽيب پوئتي سرڪايو',
  scrollForward: 'ٽيب اڳتي سرڪايو',
  moreTabs: 'وڌيڪ ٽيب',
  close: 'بند ڪريو',
  addTab: 'ٽيب شامل ڪريو',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'وڌيڪ',
  scrollBack: 'پوئتي سرڪايو',
  scrollForward: 'اڳتي سرڪايو',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'لوڊ ٿي رهيو آهي…',
  loadError: 'لوڊ نه ٿي سگهيو',
  retry: 'ٻيهر ڪوشش ڪريو',
  rename: 'نالو تبديل ڪريو: {label}',
  moved: { one: 'منتقل ٿيو: {label}', other: '{count} آئٽم منتقل ٿيا' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'مکيه',
});
