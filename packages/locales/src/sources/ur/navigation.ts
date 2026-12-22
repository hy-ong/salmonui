// Urdu text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'صفحہ بندی',
  firstPage: 'پہلا صفحہ',
  previousPage: 'پچھلا صفحہ',
  nextPage: 'اگلا صفحہ',
  lastPage: 'آخری صفحہ',
  previousPages: 'پچھلے صفحات',
  nextPages: 'اگلے صفحات',
  pageButton: 'صفحہ {page}',
  pageLabel: '',
  pagerInfo: '{pageCount} میں سے صفحہ {page}',
  pagerInfoUnknown: 'صفحہ {page}',
  pagerItems: '({count} آئٹم)',
  pageSize: 'فی صفحہ آئٹم',
  allItems: 'سب',
  goToPage: 'صفحے پر جائیں',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'صفحے کا راستہ',
  ellipsis: 'راستے کے پوشیدہ حصے دکھائیں',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'کیروسل',
  slide: 'سلائیڈ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}، ${total} میں سے ${index}` : `${total} میں سے ${index}`),
  previous: 'پچھلی سلائیڈ',
  next: 'اگلی سلائیڈ',
  play: 'خودکار سلائیڈ شو شروع کریں',
  pause: 'خودکار سلائیڈ شو روکیں',
  indicators: 'دکھانے کے لیے سلائیڈ منتخب کریں',
  indicator: (index: number, _total: number, label?: string): string => (label ? `سلائیڈ ${index}: ${label}` : `سلائیڈ ${index}`),
  // Words instead of a slash: its two numbers would swap in right-to-left text.
  fraction: (index: number, total: number): string => `${total} میں سے ${index}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'سائیڈبار',
  toggle: 'سائیڈبار کھولیں یا بند کریں',
  collapse: 'سائیڈبار سمیٹیں',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'اختیاری',
  invalid: 'خرابی',
  completed: 'مکمل',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ٹیبز کو پیچھے اسکرول کریں',
  scrollForward: 'ٹیبز کو آگے اسکرول کریں',
  moreTabs: 'مزید ٹیبز',
  close: 'بند کریں',
  addTab: 'ٹیب شامل کریں',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'مزید',
  scrollBack: 'پیچھے اسکرول کریں',
  scrollForward: 'آگے اسکرول کریں',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'لوڈ ہو رہا ہے…',
  loadError: 'لوڈ نہیں ہو سکا',
  retry: 'دوبارہ کوشش کریں',
  rename: 'نام تبدیل کریں: {label}',
  moved: { '=1': 'منتقل شدہ آئٹم: {label}', one: 'منتقل شدہ آئٹم: {count}', other: 'منتقل شدہ آئٹم: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'مرکزی',
});
