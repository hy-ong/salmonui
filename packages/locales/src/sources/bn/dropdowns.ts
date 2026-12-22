// Bengali text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'কোনো ফলাফল পাওয়া যায়নি',
  noData: 'কোনো বিকল্প নেই',
  loading: 'লোড হচ্ছে…',
  loadError: 'অনুরোধ ব্যর্থ হয়েছে',
  retry: 'আবার চেষ্টা করুন',
  selectAll: 'সব নির্বাচন করুন',
  deselectAll: 'সব নির্বাচন বাতিল করুন',
  clear: 'খালি করুন',
  removeValue: (label: string): string => `${label} সরান`,
  selectedCount: (count: number): string => `${count}টি আইটেম নির্বাচিত`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'কোনো ফলাফল নেই' : `${count}টি ফলাফল`),
  limitReached: (max: number): string => `সর্বোচ্চ ${max}টি নির্বাচনের সীমা পূর্ণ হয়েছে`,
  search: 'খুঁজুন',
  close: 'বন্ধ করুন',
  toggle: 'বিকল্পগুলো দেখান',
  selectedValues: 'নির্বাচিত মান',
  create: (text: string): string => `“${text}” যোগ করুন`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'লোড হচ্ছে…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'কোনো আইটেম নেই',
  noResults: 'কোনো মিল পাওয়া যায়নি',
  loading: 'লোড হচ্ছে…',
  loadError: 'আইটেম লোড করা যায়নি',
  retry: 'আবার চেষ্টা করুন',
  searchLabel: 'খুঁজুন',
  selectAll: 'সব নির্বাচন করুন',
  resultCount: { zero: 'কোনো ফলাফল নেই', one: '{count}টি ফলাফল', other: '{count}টি ফলাফল' },
  selectionLimit: 'সর্বোচ্চ {max}টি নির্বাচনের সীমা পূর্ণ হয়েছে',
  moved: '{label} সরানো হয়েছে: {count}টির মধ্যে {position} নম্বর অবস্থান',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'পরামর্শ',
  noResults: 'কোনো ফলাফল নেই',
  loading: 'লোড হচ্ছে…',
  loadError: 'পরামর্শ লোড করা যায়নি',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'উপলব্ধ',
  targetList: 'নির্বাচিত',
  moveToTarget: 'নির্বাচিত তালিকায় সরান',
  moveToSource: 'উপলব্ধ তালিকায় ফিরিয়ে নিন',
  remove: '{label} সরান',
  selectAll: 'সব নির্বাচন করুন',
  searchLabel: 'খুঁজুন',
  noData: 'কোনো আইটেম নেই',
  noResults: 'কোনো মিল পাওয়া যায়নি',
  previousPage: 'আগের পৃষ্ঠা',
  nextPage: 'পরের পৃষ্ঠা',
});
