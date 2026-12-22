// Konkani (Devanagari) text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'परिणाम मेळूंक नात',
  noData: 'पर्याय नात',
  loading: 'लोड जाता…',
  loadError: 'विनंती पुराय जावंक ना',
  retry: 'परत यत्न करात',
  selectAll: 'सगळे वेंचात',
  deselectAll: 'सगळी वेंचणी काडात',
  clear: 'पुसात',
  removeValue: (label: string): string => `काडात: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `${count} घटक वेंचला` : `${count} घटक वेंचल्यात`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'परिणाम नात' : `${count} परिणाम`),
  limitReached: (max: number): string => `वेंचणेची मर्यादा (${max}) पुराय जाली`,
  search: 'सोदात',
  close: 'बंद करात',
  toggle: 'पर्याय दाखयात',
  selectedValues: 'वेंचिल्लीं मोलां',
  create: (text: string): string => `“${text}” जोडात`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'लोड जाता…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'घटक नात',
  noResults: 'जुळपी घटक मेळूंक नात',
  loading: 'लोड जाता…',
  loadError: 'घटक लोड जावंक नात',
  retry: 'परत यत्न करात',
  searchLabel: 'सोदात',
  selectAll: 'सगळे वेंचात',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'परिणाम नात', one: '{count} परिणाम', other: '{count} परिणाम' }),
  selectionLimit: 'वेंचणेची मर्यादा ({max}) पुराय जाली',
  moved: '{label}: नवी सुवात {position}, वट्ट {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'सुचोवण्यो',
  noResults: 'परिणाम नात',
  loading: 'लोड जाता…',
  loadError: 'सुचोवण्यो लोड जावंक नात',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'उपलब्ध',
  targetList: 'वेंचिल्लीं',
  moveToTarget: 'वेंचिल्ल्यांत व्हरात',
  moveToSource: 'उपलब्धांत परत व्हरात',
  remove: 'काडात: {label}',
  selectAll: 'सगळे वेंचात',
  searchLabel: 'सोदात',
  noData: 'घटक नात',
  noResults: 'जुळपी घटक मेळूंक नात',
  previousPage: 'फाटलें पान',
  nextPage: 'फुडलें पान',
});
