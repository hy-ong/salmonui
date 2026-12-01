// Coptic (Bohairic) text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ⲙⲡⲟⲩϫⲉⲙ ϩⲗⲓ',
  noData: 'ⲙⲙⲟⲛ ϩⲗⲓ ⲉⲥⲟⲧⲡϥ',
  loading: 'ⲡⲓⲓⲛⲓ ⲉϧⲟⲩⲛ…',
  loadError: 'ⲙⲡⲉ ⲡⲓϣⲓⲛⲓ ϣⲱⲡⲓ',
  retry: 'ⲉⲣⲡⲓⲣⲁⲍⲓⲛ ⲛⲕⲉⲥⲟⲡ',
  selectAll: 'ⲥⲱⲧⲡ ⲛⲟⲩⲟⲛ ⲛⲓⲃⲉⲛ',
  deselectAll: 'ⲃⲱⲗ ⲉⲃⲟⲗ ⲙⲡⲓⲥⲱⲧⲡ ⲧⲏⲣϥ',
  clear: 'ϥⲱⲧⲉ',
  removeValue: (label: string): string => `ⲱⲗⲓ: ${label}`,
  selectedCount: (count: number, _plural: Intl.LDMLPluralRule): string => `ⲛⲏ ⲉⲧⲁⲩⲥⲟⲧⲡⲟⲩ: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, _plural: Intl.LDMLPluralRule): string => (count === 0 ? 'ⲙⲡⲟⲩϫⲉⲙ ϩⲗⲓ' : `ⲛⲏ ⲉⲧⲁⲩϫⲉⲙⲟⲩ: ${count}`),
  limitReached: (max: number): string => `ⲁⲕⲫⲟϩ ⲉⲡⲁⲩⲣⲏϫ ⲙⲡⲓⲥⲱⲧⲡ: ${max}`,
  search: 'ⲕⲱϯ',
  close: 'ϣⲱⲧⲉⲙ',
  toggle: 'ⲟⲩⲱⲛϩ ⲛⲛⲓϩⲱⲃ ⲉⲥⲟⲧⲡⲟⲩ',
  selectedValues: 'ⲛⲓⲧⲓⲙⲏ ⲉⲧⲁⲩⲥⲟⲧⲡⲟⲩ',
  create: (text: string): string => `ⲟⲩⲁϩ: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ⲡⲓⲓⲛⲓ ⲉϧⲟⲩⲛ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ⲙⲙⲟⲛ ϩⲱⲃ',
  noResults: 'ⲙⲡⲟⲩϫⲉⲙ ϩⲗⲓ ⲉϥⲧⲟⲛⲧⲉⲛ',
  loading: 'ⲡⲓⲓⲛⲓ ⲉϧⲟⲩⲛ…',
  loadError: 'ⲙⲡⲟⲩϣϫⲉⲙϫⲟⲙ ⲛⲓⲛⲓ ⲛⲛⲓϩⲱⲃ ⲉϧⲟⲩⲛ',
  retry: 'ⲉⲣⲡⲓⲣⲁⲍⲓⲛ ⲛⲕⲉⲥⲟⲡ',
  searchLabel: 'ⲕⲱϯ',
  selectAll: 'ⲥⲱⲧⲡ ⲛⲟⲩⲟⲛ ⲛⲓⲃⲉⲛ',
  resultCount: { zero: 'ⲙⲡⲟⲩϫⲉⲙ ϩⲗⲓ', other: 'ⲛⲏ ⲉⲧⲁⲩϫⲉⲙⲟⲩ: {count}' },
  selectionLimit: 'ⲁⲕⲫⲟϩ ⲉⲡⲁⲩⲣⲏϫ ⲙⲡⲓⲥⲱⲧⲡ: {max}',
  moved: '{label}: ⲡⲓⲙⲁ ⲙⲃⲉⲣⲓ {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ϩⲁⲛⲥⲟϭⲛⲓ',
  noResults: 'ⲙⲡⲟⲩϫⲉⲙ ϩⲗⲓ',
  loading: 'ⲡⲓⲓⲛⲓ ⲉϧⲟⲩⲛ…',
  loadError: 'ⲙⲡⲟⲩϣϫⲉⲙϫⲟⲙ ⲛⲓⲛⲓ ⲛⲛⲓⲥⲟϭⲛⲓ ⲉϧⲟⲩⲛ',
});
