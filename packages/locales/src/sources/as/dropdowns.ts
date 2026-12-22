// Assamese text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'কোনো ফলাফল পোৱা নগ’ল',
  noData: 'কোনো বিকল্প নাই',
  loading: 'ল’ড হৈ আছে…',
  loadError: 'অনুৰোধ বিফল হ’ল',
  retry: 'পুনৰ চেষ্টা কৰক',
  selectAll: 'সকলো বাছনি কৰক',
  deselectAll: 'সকলো বাছনি আঁতৰাওক',
  clear: 'খালী কৰক',
  removeValue: (label: string): string => `আঁতৰাওক: ${label}`,
  selectedCount: (count: number): string => `${count}টা বস্তু বাছনি কৰা হৈছে`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'কোনো ফলাফল নাই' : `${count}টা ফলাফল`),
  limitReached: (max: number): string => `সৰ্বাধিক ${max}টা বাছনিৰ সীমাত উপনীত হ’ল`,
  search: 'সন্ধান কৰক',
  close: 'বন্ধ কৰক',
  toggle: 'বিকল্পসমূহ দেখুৱাওক',
  selectedValues: 'বাছনি কৰা মানসমূহ',
  create: (text: string): string => `“${text}” যোগ কৰক`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ল’ড হৈ আছে…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'কোনো বস্তু নাই',
  noResults: 'একো মিল পোৱা নগ’ল',
  loading: 'ল’ড হৈ আছে…',
  loadError: 'বস্তুসমূহ ল’ড কৰিব পৰা নগ’ল',
  retry: 'পুনৰ চেষ্টা কৰক',
  searchLabel: 'সন্ধান কৰক',
  selectAll: 'সকলো বাছনি কৰক',
  resultCount: { zero: 'কোনো ফলাফল নাই', one: '{count}টা ফলাফল', other: '{count}টা ফলাফল' },
  selectionLimit: 'সৰ্বাধিক {max}টা বাছনিৰ সীমাত উপনীত হ’ল',
  moved: '{label}: মুঠ {count}টাৰ {position} নম্বৰ স্থানলৈ স্থানান্তৰ কৰা হ’ল',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'পৰামৰ্শসমূহ',
  noResults: 'কোনো ফলাফল নাই',
  loading: 'ল’ড হৈ আছে…',
  loadError: 'পৰামৰ্শ ল’ড কৰিব পৰা নগ’ল',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'উপলব্ধ',
  targetList: 'বাছনি কৰা',
  moveToTarget: 'বাছনি কৰালৈ নিয়ক',
  moveToSource: 'উপলব্ধলৈ ঘূৰাই নিয়ক',
  remove: 'আঁতৰাওক: {label}',
  selectAll: 'সকলো বাছনি কৰক',
  searchLabel: 'সন্ধান কৰক',
  noData: 'কোনো বস্তু নাই',
  noResults: 'একো মিল পোৱা নগ’ল',
  previousPage: 'পূৰ্বৱৰ্তী পৃষ্ঠা',
  nextPage: 'পৰৱৰ্তী পৃষ্ঠা',
});
