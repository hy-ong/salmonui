// Dogri text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'कोई नतीजा नेईं लब्भा',
  noData: 'कोई विकल्प नेईं',
  loading: 'लोड होआ करदा ऐ…',
  loadError: 'अनुरोध नाकाम होई गेआ',
  retry: 'फ्ही कोशश करो',
  selectAll: 'सारे चुनो',
  deselectAll: 'सारें दी चोन हटाओ',
  clear: 'साफ करो',
  removeValue: (label: string): string => `हटाओ: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'चीज चुनी गेई' : 'चीजां चुनियां गेइयां'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'कोई नतीजा नेईं' : `${count} ${plural === 'one' ? 'नतीजा' : 'नतीजे'}`),
  limitReached: (max: number): string => `चोन दी सीमा पूरी होई गेई: ${max}`,
  search: 'तुप्पो',
  close: 'बंद करो',
  toggle: 'विकल्प दस्सो',
  selectedValues: 'चुने गेदे मुल्ल',
  create: (text: string): string => `जोड़ो: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'लोड होआ करदा ऐ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'कोई चीज नेईं',
  noResults: 'कोई मेल नेईं लब्भा',
  loading: 'लोड होआ करदा ऐ…',
  loadError: 'चीजां लोड नेईं होई सकियां',
  retry: 'फ्ही कोशश करो',
  searchLabel: 'तुप्पो',
  selectAll: 'सारे चुनो',
  resultCount: { zero: 'कोई नतीजा नेईं', one: '{count} नतीजा', other: '{count} नतीजे' },
  selectionLimit: 'चोन दी सीमा पूरी होई गेई: {max}',
  moved: 'सरकाया गेआ: {label}। थाह्र {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'सुझाऽ',
  noResults: 'कोई नतीजा नेईं',
  loading: 'लोड होआ करदा ऐ…',
  loadError: 'सुझाऽ लोड नेईं होई सके',
});
