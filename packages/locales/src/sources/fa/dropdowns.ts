// fa text of the @salmonui/dropdowns families (see ../fa.ts). Persian nouns
// stay singular after a number, so the texts need no plural category.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'نتیجه‌ای پیدا نشد',
  noData: 'گزینه‌ای وجود ندارد',
  loading: 'در حال بارگیری…',
  loadError: 'درخواست ناموفق بود',
  retry: 'تلاش دوباره',
  selectAll: 'انتخاب همه',
  deselectAll: 'لغو انتخاب همه',
  clear: 'پاک کردن',
  removeValue: (label: string): string => `برداشتن ${label}`,
  selectedCount: (count: number): string => `${count} مورد انتخاب شده است`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'نتیجه‌ای وجود ندارد' : `${count} نتیجه`),
  limitReached: (max: number): string => `انتخاب به حد مجاز ${max} مورد رسیده است`,
  search: 'جستجو',
  close: 'بستن',
  toggle: 'نمایش گزینه‌ها',
  selectedValues: 'مقدارهای انتخاب‌شده',
  create: (text: string): string => `افزودن «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'در حال بارگیری…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'موردی وجود ندارد',
  noResults: 'مورد منطبقی پیدا نشد',
  loading: 'در حال بارگیری…',
  loadError: 'موارد بارگیری نشدند',
  retry: 'تلاش دوباره',
  searchLabel: 'جستجو',
  selectAll: 'انتخاب همه',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'نتیجه‌ای وجود ندارد', one: '{count} نتیجه', other: '{count} نتیجه' }),
  selectionLimit: 'انتخاب به حد مجاز {max} مورد رسیده است',
  moved: '{label} به جایگاه {position} از {count} منتقل شد',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'پیشنهادها',
  noResults: 'نتیجه‌ای وجود ندارد',
  loading: 'در حال بارگیری…',
  loadError: 'پیشنهادها بارگیری نشدند',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'موجود',
  targetList: 'انتخاب‌شده',
  moveToTarget: 'انتقال به انتخاب‌شده‌ها',
  moveToSource: 'بازگرداندن به موجودها',
  remove: 'برداشتن {label}',
  selectAll: 'انتخاب همه',
  searchLabel: 'جستجو',
  noData: 'موردی وجود ندارد',
  noResults: 'مورد منطبقی پیدا نشد',
  previousPage: 'صفحهٔ قبل',
  nextPage: 'صفحهٔ بعد',
});
