// Sindhi (Arabic script) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ڪوبه نتيجو نه مليو',
  noData: 'ڪوبه اختيار ناهي',
  loading: 'لوڊ ٿي رهيو آهي…',
  loadError: 'درخواست ناڪام ٿي',
  retry: 'ٻيهر ڪوشش ڪريو',
  selectAll: 'سڀ چونڊيو',
  deselectAll: 'سڀني جي چونڊ ختم ڪريو',
  clear: 'صاف ڪريو',
  removeValue: (label: string): string => `هٽايو: ${label}`,
  selectedCount: (count: number): string => `${count} آئٽم چونڊيل`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'ڪوبه نتيجو ناهي' : `${count} ${plural === 'one' ? 'نتيجو' : 'نتيجا'}`),
  limitReached: (max: number): string => `چونڊ جي حد پوري ٿي وئي: ${max}`,
  search: 'ڳولا',
  close: 'بند ڪريو',
  toggle: 'اختيار ڏيکاريو',
  selectedValues: 'چونڊيل قدر',
  create: (text: string): string => `شامل ڪريو: ”${text}“`,
});

export const select = dropdown;

export const combobox = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'لوڊ ٿي رهيو آهي…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ڪوبه آئٽم ناهي',
  noResults: 'ڪوبه نتيجو نه مليو',
  loading: 'لوڊ ٿي رهيو آهي…',
  loadError: 'آئٽم لوڊ نه ٿي سگهيا',
  retry: 'ٻيهر ڪوشش ڪريو',
  searchLabel: 'ڳولا',
  selectAll: 'سڀ چونڊيو',
  resultCount: { zero: 'ڪوبه نتيجو ناهي', one: '{count} نتيجو', other: '{count} نتيجا' },
  selectionLimit: 'چونڊ جي حد پوري ٿي وئي: {max}',
  moved: '{label}: نئين جاءِ {position}، ڪل {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'تجويزون',
  noResults: 'ڪوبه نتيجو ناهي',
  loading: 'لوڊ ٿي رهيو آهي…',
  loadError: 'تجويزون لوڊ نه ٿي سگهيون',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'موجود',
  targetList: 'چونڊيل',
  moveToTarget: 'چونڊيل ڏانهن منتقل ڪريو',
  moveToSource: 'موجود ڏانهن واپس منتقل ڪريو',
  remove: 'هٽايو: {label}',
  selectAll: 'سڀ چونڊيو',
  searchLabel: 'ڳولا',
  noData: 'ڪوبه آئٽم ناهي',
  noResults: 'ڪوبه نتيجو نه مليو',
  previousPage: 'پويون صفحو',
  nextPage: 'اڳيون صفحو',
});
