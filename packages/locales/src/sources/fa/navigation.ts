// fa text of the @salmonui/navigation families (see ../fa.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'صفحه‌بندی',
  firstPage: 'صفحهٔ اول',
  previousPage: 'صفحهٔ قبل',
  nextPage: 'صفحهٔ بعد',
  lastPage: 'صفحهٔ آخر',
  previousPages: 'صفحه‌های قبلی',
  nextPages: 'صفحه‌های بعدی',
  pageButton: 'صفحهٔ {page}',
  pageLabel: '',
  pagerInfo: 'صفحهٔ {page} از {pageCount}',
  pagerInfoUnknown: 'صفحهٔ {page}',
  pagerItems: { one: '({count} مورد)', other: '({count} مورد)' },
  pageSize: 'تعداد موارد در صفحه',
  allItems: 'همه',
  goToPage: 'رفتن به صفحه',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'مسیر ناوبری',
  ellipsis: 'نمایش بخش‌های پنهان مسیر ناوبری',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'نمایش چرخشی',
  slide: 'اسلاید',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}، ${index} از ${total}` : `${index} از ${total}`),
  previous: 'اسلاید قبل',
  next: 'اسلاید بعد',
  play: 'شروع نمایش خودکار اسلایدها',
  pause: 'توقف نمایش خودکار اسلایدها',
  indicators: 'انتخاب اسلاید برای نمایش',
  indicator: (index: number, _total: number, label?: string): string => (label ? `اسلاید ${index}: ${label}` : `اسلاید ${index}`),
  fraction: (index: number, total: number): string => `${index} از ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'نوار کناری',
  toggle: 'نمایش/پنهان کردن نوار کناری',
  collapse: 'جمع کردن نوار کناری',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'اختیاری',
  invalid: 'خطا',
  completed: 'تکمیل‌شده',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'پیمایش زبانه‌ها به عقب',
  scrollForward: 'پیمایش زبانه‌ها به جلو',
  moreTabs: 'زبانه‌های بیشتر',
  close: 'بستن',
  addTab: 'افزودن زبانه',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'بیشتر',
  scrollBack: 'پیمایش به عقب',
  scrollForward: 'پیمایش به جلو',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'در حال بارگیری…',
  loadError: 'بارگیری ناموفق بود',
  retry: 'تلاش دوباره',
  rename: 'تغییر نام {label}',
  moved: { '=1': '{label} جابه‌جا شد', one: '{count} مورد جابه‌جا شد', other: '{count} مورد جابه‌جا شد' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'منوی اصلی',
});
