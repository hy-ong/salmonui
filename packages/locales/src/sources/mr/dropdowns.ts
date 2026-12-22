// Marathi text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'कोणतेही परिणाम आढळले नाहीत',
  noData: 'कोणतेही पर्याय नाहीत',
  loading: 'लोड होत आहे…',
  loadError: 'विनंती अयशस्वी झाली',
  retry: 'पुन्हा प्रयत्न करा',
  selectAll: 'सर्व निवडा',
  deselectAll: 'सर्व निवड काढा',
  clear: 'साफ करा',
  removeValue: (label: string): string => `काढून टाका: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `${count} आयटम निवडला` : `${count} आयटम निवडले`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'कोणतेही परिणाम नाहीत' : `${count} परिणाम`),
  limitReached: (max: number): string => `निवडीची कमाल मर्यादा गाठली: ${max}`,
  search: 'शोधा',
  close: 'बंद करा',
  toggle: 'पर्याय दाखवा',
  selectedValues: 'निवडलेली मूल्ये',
  create: (text: string): string => `“${text}” जोडा`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'लोड होत आहे…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'कोणतेही आयटम नाहीत',
  noResults: 'कोणतीही जुळणी आढळली नाही',
  loading: 'लोड होत आहे…',
  loadError: 'आयटम लोड करता आले नाहीत',
  retry: 'पुन्हा प्रयत्न करा',
  searchLabel: 'शोधा',
  selectAll: 'सर्व निवडा',
  resultCount: { zero: 'कोणतेही परिणाम नाहीत', one: '{count} परिणाम', other: '{count} परिणाम' },
  selectionLimit: 'निवडीची कमाल मर्यादा गाठली: {max}',
  moved: 'हलवलेला आयटम: {label}, {count} पैकी स्थान {position}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'सुचवलेले पर्याय',
  noResults: 'कोणतेही परिणाम नाहीत',
  loading: 'लोड होत आहे…',
  loadError: 'सुचवलेले पर्याय लोड करता आले नाहीत',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'उपलब्ध',
  targetList: 'निवडलेले',
  moveToTarget: 'निवडलेल्यांमध्ये हलवा',
  moveToSource: 'उपलब्धमध्ये परत हलवा',
  remove: 'काढून टाका: {label}',
  selectAll: 'सर्व निवडा',
  searchLabel: 'शोधा',
  noData: 'कोणतेही आयटम नाहीत',
  noResults: 'कोणतीही जुळणी आढळली नाही',
  previousPage: 'मागील पृष्ठ',
  nextPage: 'पुढील पृष्ठ',
});
