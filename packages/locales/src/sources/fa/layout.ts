// fa text of the @salmonui/layout families (see ../fa.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'کپی',
  copied: 'کپی شد',
  expand: 'باز کردن',
  collapse: 'جمع کردن',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'داده‌ای وجود ندارد',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'تغییر اندازه',
  collapsePane: 'جمع کردن',
  expandPane: 'باز کردن',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'پنل',
  instructions: 'برای برداشتن پنل، Enter یا کلید فاصله را فشار دهید. کلیدهای جهت‌نما آن را جابه‌جا می‌کنند، Shift با کلیدهای جهت‌نما اندازهٔ آن را تغییر می‌دهد، Enter یا کلید فاصله آن را رها می‌کند و Escape لغو می‌کند.',
  grabbed: '{label} برداشته شد: سطر {row}، ستون {column}.',
  moved: '{label} جابه‌جا شد: سطر {row}، ستون {column}.',
  resized: 'اندازهٔ {label} تغییر کرد: {width} در {height}.',
  dropped: '{label} رها شد: سطر {row}، ستون {column}.',
  cancelled: '{label} بازگردانده شد: سطر {row}، ستون {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'پیش‌نمایش',
  close: 'بستن',
  previous: 'قبلی',
  next: 'بعدی',
  zoomIn: 'بزرگ‌نمایی',
  zoomOut: 'کوچک‌نمایی',
  rotateLeft: 'چرخش به چپ',
  rotateRight: 'چرخش به راست',
  flipHorizontal: 'قرینهٔ افقی',
  flipVertical: 'قرینهٔ عمودی',
  reset: 'بازنشانی',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'موفقیت',
  error: 'خطا',
  info: 'اطلاعات',
  warning: 'هشدار',
  notFound: 'صفحه پیدا نشد',
  forbidden: 'دسترسی رد شد',
  serverError: 'خطای سرور',
});
