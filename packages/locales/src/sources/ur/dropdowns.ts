// Urdu text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'کوئی نتیجہ نہیں ملا',
  noData: 'کوئی اختیار نہیں',
  loading: 'لوڈ ہو رہا ہے…',
  loadError: 'درخواست ناکام ہو گئی',
  retry: 'دوبارہ کوشش کریں',
  selectAll: 'سب منتخب کریں',
  deselectAll: 'سب کا انتخاب ختم کریں',
  clear: 'صاف کریں',
  removeValue: (label: string): string => `ہٹائیں: ${label}`,
  selectedCount: (count: number): string => `${count} آئٹم منتخب`,
  moreValues: (count: number): string => `مزید ${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'کوئی نتیجہ نہیں' : `${count} ${plural === 'one' ? 'نتیجہ' : 'نتائج'}`),
  limitReached: (max: number): string => `انتخاب کی حد پوری ہو گئی: ${max}`,
  search: 'تلاش کریں',
  close: 'بند کریں',
  toggle: 'اختیارات دکھائیں',
  selectedValues: 'منتخب اقدار',
  create: (text: string): string => `شامل کریں: ”${text}“`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'لوڈ ہو رہا ہے…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'کوئی آئٹم نہیں',
  noResults: 'کوئی مماثل آئٹم نہیں ملا',
  loading: 'لوڈ ہو رہا ہے…',
  loadError: 'آئٹم لوڈ نہیں ہو سکے',
  retry: 'دوبارہ کوشش کریں',
  searchLabel: 'تلاش کریں',
  selectAll: 'سب منتخب کریں',
  resultCount: { zero: 'کوئی نتیجہ نہیں', one: '{count} نتیجہ', other: '{count} نتائج' },
  selectionLimit: 'انتخاب کی حد پوری ہو گئی: {max}',
  moved: '{label}: نیا مقام {position}، کل {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'تجاویز',
  noResults: 'کوئی نتیجہ نہیں',
  loading: 'لوڈ ہو رہا ہے…',
  loadError: 'تجاویز لوڈ نہیں ہو سکیں',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'دستیاب',
  targetList: 'منتخب',
  moveToTarget: 'منتخب میں منتقل کریں',
  moveToSource: 'دستیاب میں واپس منتقل کریں',
  remove: 'ہٹائیں: {label}',
  selectAll: 'سب منتخب کریں',
  searchLabel: 'تلاش کریں',
  noData: 'کوئی آئٹم نہیں',
  noResults: 'کوئی مماثل آئٹم نہیں ملا',
  previousPage: 'پچھلا صفحہ',
  nextPage: 'اگلا صفحہ',
});
