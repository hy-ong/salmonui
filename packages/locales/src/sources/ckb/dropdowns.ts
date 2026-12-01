// Central Kurdish (Sorani) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// A noun after a number stays singular; only the verb follows the count.
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ھیچ ئەنجامێک نەدۆزرایەوە',
  noData: 'ھیچ ھەڵبژاردەیەک نییە',
  loading: 'بار دەکرێت…',
  loadError: 'داواکارییەکە سەرنەکەوت',
  retry: 'دووبارە ھەوڵدانەوە',
  selectAll: 'دیاریکردنی ھەموو',
  deselectAll: 'لابردنی دیاریکردنی ھەموو',
  clear: 'پاککردنەوە',
  removeValue: (label: string): string => `لابردن: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `${count} بڕگە دیاریکراوە` : `${count} بڕگە دیاریکراون`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'ھیچ ئەنجامێک نییە' : `${count} ئەنجام`),
  limitReached: (max: number): string => `گەیشتیتە سنووری دیاریکردن (${max})`,
  search: 'گەڕان',
  close: 'داخستن',
  toggle: 'پیشاندانی ھەڵبژاردەکان',
  selectedValues: 'بەھا دیاریکراوەکان',
  create: (text: string): string => `زیادکردنی «${text}»`,
});

export const select = dropdown;

export const combobox = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'بار دەکرێت…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ھیچ بڕگەیەک نییە',
  noResults: 'ھیچ ھاوتایەک نەدۆزرایەوە',
  loading: 'بار دەکرێت…',
  loadError: 'بارکردنی بڕگەکان سەرنەکەوت',
  retry: 'دووبارە ھەوڵدانەوە',
  searchLabel: 'گەڕان',
  selectAll: 'دیاریکردنی ھەموو',
  resultCount: { zero: 'ھیچ ئەنجامێک نییە', one: 'یەک ئەنجام', other: '{count} ئەنجام' },
  selectionLimit: 'گەیشتیتە سنووری دیاریکردن ({max})',
  moved: '{label} گوازرایەوە بۆ شوێنی {position} لە {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'پێشنیارەکان',
  noResults: 'ھیچ ئەنجامێک نییە',
  loading: 'بار دەکرێت…',
  loadError: 'پێشنیارەکان بار نەکران',
});
