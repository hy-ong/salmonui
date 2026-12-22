// ar text of the @salmonui/dropdowns families (see ../ar.ts). The functions
// take the plural category of the count from the component.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'لم يتم العثور على نتائج',
  noData: 'لا توجد خيارات',
  loading: 'جارٍ التحميل…',
  loadError: 'تعذّر تنفيذ الطلب',
  retry: 'إعادة المحاولة',
  selectAll: 'تحديد الكل',
  deselectAll: 'إلغاء تحديد الكل',
  clear: 'مسح',
  removeValue: (label: string): string => `إزالة ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    plural === 'one' ? `تم تحديد عنصر واحد (${count})` : plural === 'two' ? `تم تحديد عنصرين (${count})` : `تم تحديد ${count} ${plural === 'few' ? 'عناصر' : plural === 'many' ? 'عنصرًا' : 'عنصر'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'لا توجد نتائج' : plural === 'one' ? `نتيجة واحدة (${count})` : plural === 'two' ? `نتيجتان (${count})` : `${count} ${plural === 'few' ? 'نتائج' : 'نتيجة'}`,
  limitReached: (max: number): string => `تم بلوغ الحد الأقصى للتحديد: ${max}`,
  search: 'بحث',
  close: 'إغلاق',
  toggle: 'إظهار الخيارات',
  selectedValues: 'القيم المحددة',
  create: (text: string): string => `إضافة "${text}"`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'جارٍ التحميل…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'لا توجد عناصر',
  noResults: 'لا توجد نتائج مطابقة',
  loading: 'جارٍ التحميل…',
  loadError: 'تعذّر تحميل العناصر',
  retry: 'إعادة المحاولة',
  searchLabel: 'بحث',
  selectAll: 'تحديد الكل',
  resultCount: /* @__PURE__ */ Object.freeze({
    zero: 'لا توجد نتائج',
    one: 'نتيجة واحدة',
    two: 'نتيجتان ({count})',
    few: '{count} نتائج',
    many: '{count} نتيجة',
    other: '{count} نتيجة',
  }),
  selectionLimit: 'تم بلوغ الحد الأقصى للتحديد: {max}',
  moved: 'تم نقل {label} إلى الموضع {position} من {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'الاقتراحات',
  noResults: 'لا توجد نتائج',
  loading: 'جارٍ التحميل…',
  loadError: 'تعذّر تحميل الاقتراحات',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'المتاحة',
  targetList: 'المحددة',
  moveToTarget: 'نقل إلى المحددة',
  moveToSource: 'إعادة إلى المتاحة',
  remove: 'إزالة {label}',
  selectAll: 'تحديد الكل',
  searchLabel: 'بحث',
  noData: 'لا توجد عناصر',
  noResults: 'لا توجد نتائج مطابقة',
  previousPage: 'الصفحة السابقة',
  nextPage: 'الصفحة التالية',
});
