// Hindi text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'कोई परिणाम नहीं मिला',
  noData: 'कोई विकल्प नहीं',
  loading: 'लोड हो रहा है…',
  loadError: 'अनुरोध विफल रहा',
  retry: 'फिर कोशिश करें',
  selectAll: 'सभी चुनें',
  deselectAll: 'सभी का चयन हटाएँ',
  clear: 'साफ़ करें',
  removeValue: (label: string): string => `हटाएँ: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} आइटम ${plural === 'one' ? 'चुना गया' : 'चुने गए'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'कोई परिणाम नहीं' : `${count} परिणाम`),
  limitReached: (max: number): string => `चयन की सीमा (${max}) पूरी हो गई`,
  search: 'खोजें',
  close: 'बंद करें',
  toggle: 'विकल्प दिखाएँ',
  selectedValues: 'चुने गए मान',
  create: (text: string): string => `“${text}” जोड़ें`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'लोड हो रहा है…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'कोई आइटम नहीं',
  noResults: 'कोई मिलान नहीं मिला',
  loading: 'लोड हो रहा है…',
  loadError: 'आइटम लोड नहीं हो सके',
  retry: 'फिर कोशिश करें',
  searchLabel: 'खोजें',
  selectAll: 'सभी चुनें',
  resultCount: { zero: 'कोई परिणाम नहीं', one: '{count} परिणाम', other: '{count} परिणाम' },
  selectionLimit: 'चयन की सीमा ({max}) पूरी हो गई',
  moved: 'स्थान बदला गया: {label}, {count} में से स्थान {position}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'सुझाव',
  noResults: 'कोई परिणाम नहीं',
  loading: 'लोड हो रहा है…',
  loadError: 'सुझाव लोड नहीं हो सके',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'उपलब्ध',
  targetList: 'चुने गए',
  moveToTarget: 'चुने गए में ले जाएँ',
  moveToSource: 'उपलब्ध में वापस ले जाएँ',
  remove: 'हटाएँ: {label}',
  selectAll: 'सभी चुनें',
  searchLabel: 'खोजें',
  noData: 'कोई आइटम नहीं',
  noResults: 'कोई मिलान नहीं मिला',
  previousPage: 'पिछला पेज',
  nextPage: 'अगला पेज',
});
