// Maithili text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'कोनो परिणाम नहि भेटल',
  noData: 'कोनो विकल्प नहि',
  loading: 'लोड भऽ रहल अछि…',
  loadError: 'अनुरोध विफल भेल',
  retry: 'फेर प्रयास करू',
  selectAll: 'सभ चुनू',
  deselectAll: 'सभक चयन हटाउ',
  clear: 'साफ करू',
  removeValue: (label: string): string => `${label} हटाउ`,
  selectedCount: (count: number): string => `${count} आइटम चुनल गेल`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'कोनो परिणाम नहि' : `${count} परिणाम`),
  limitReached: (max: number): string => `चयनक सीमा पूरा भेल: ${max}`,
  search: 'खोजू',
  close: 'बन्न करू',
  toggle: 'विकल्प देखाउ',
  selectedValues: 'चुनल मान',
  create: (text: string): string => `“${text}” जोड़ू`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'लोड भऽ रहल अछि…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'कोनो आइटम नहि',
  noResults: 'कोनो मेल नहि भेटल',
  loading: 'लोड भऽ रहल अछि…',
  loadError: 'आइटम लोड नहि भऽ सकल',
  retry: 'फेर प्रयास करू',
  searchLabel: 'खोजू',
  selectAll: 'सभ चुनू',
  resultCount: { zero: 'कोनो परिणाम नहि', other: '{count} परिणाम' },
  selectionLimit: 'चयनक सीमा पूरा भेल: {max}',
  moved: '{label}: नव स्थान {position}/{count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'सुझाव',
  noResults: 'कोनो परिणाम नहि',
  loading: 'लोड भऽ रहल अछि…',
  loadError: 'सुझाव लोड नहि भऽ सकल',
});
