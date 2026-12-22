// ar text of the @salmonui/navigation families (see ../ar.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'التنقل بين الصفحات',
  firstPage: 'الصفحة الأولى',
  previousPage: 'الصفحة السابقة',
  nextPage: 'الصفحة التالية',
  lastPage: 'الصفحة الأخيرة',
  previousPages: 'الصفحات السابقة',
  nextPages: 'الصفحات التالية',
  pageButton: 'الصفحة {page}',
  pageLabel: '',
  pagerInfo: 'الصفحة {page} من {pageCount}',
  pagerInfoUnknown: 'الصفحة {page}',
  pagerItems: {
    zero: '({count} عنصر)',
    one: '({count} عنصر)',
    two: '({count} من العناصر)',
    few: '({count} عناصر)',
    many: '({count} عنصرًا)',
    other: '({count} عنصر)',
  },
  pageSize: 'عدد العناصر في الصفحة',
  allItems: 'الكل',
  goToPage: 'الانتقال إلى الصفحة',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'مسار التنقل',
  ellipsis: 'إظهار عناصر مسار التنقل المخفية',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'عرض دوّار',
  slide: 'شريحة',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}، ${index} من ${total}` : `${index} من ${total}`),
  previous: 'الشريحة السابقة',
  next: 'الشريحة التالية',
  play: 'بدء العرض التلقائي للشرائح',
  pause: 'إيقاف العرض التلقائي للشرائح',
  indicators: 'اختيار الشريحة المطلوب عرضها',
  indicator: (index: number, _total: number, label?: string): string => (label ? `الشريحة ${index}: ${label}` : `الشريحة ${index}`),
  fraction: (index: number, total: number): string => `${index} من ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'الشريط الجانبي',
  toggle: 'إظهار/إخفاء الشريط الجانبي',
  collapse: 'طي الشريط الجانبي',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'اختياري',
  invalid: 'خطأ',
  completed: 'مكتمل',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'تمرير علامات التبويب إلى الخلف',
  scrollForward: 'تمرير علامات التبويب إلى الأمام',
  moreTabs: 'المزيد من علامات التبويب',
  close: 'إغلاق',
  addTab: 'إضافة علامة تبويب',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'المزيد',
  scrollBack: 'التمرير إلى الخلف',
  scrollForward: 'التمرير إلى الأمام',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'جارٍ التحميل…',
  loadError: 'تعذّر التحميل',
  retry: 'إعادة المحاولة',
  rename: 'إعادة تسمية {label}',
  moved: {
    '=1': 'تم نقل {label}',
    zero: 'تم نقل {count} عنصر',
    one: 'تم نقل عنصر واحد ({count})',
    two: 'تم نقل عنصرين ({count})',
    few: 'تم نقل {count} عناصر',
    many: 'تم نقل {count} عنصرًا',
    other: 'تم نقل {count} عنصر',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'القائمة الرئيسية',
});
