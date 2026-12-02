// Hawaiian text of the @salmonui/dropdowns families. Hawaiian nouns do not
// change for the plural, so the counts need no plural forms.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ʻAʻohe hopena i loaʻa',
  noData: 'ʻAʻohe koho',
  loading: 'Ke hoʻouka nei…',
  loadError: 'ʻAʻole i kūleʻa ka noi',
  retry: 'Hoʻāʻo hou',
  selectAll: 'Koho i nā mea a pau',
  deselectAll: 'Wehe i nā koho a pau',
  clear: 'Hoʻohakahaka',
  removeValue: (label: string): string => `Kāpae: ${label}`,
  selectedCount: (count: number): string => `${count} i koho ʻia`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'ʻAʻohe hopena' : `${count} hopena`),
  limitReached: (max: number): string => `Ua hōʻea i ka palena koho: ${max}`,
  search: 'Huli',
  close: 'Pani',
  toggle: 'Hōʻike i nā koho',
  selectedValues: 'Nā waiwai i koho ʻia',
  create: (text: string): string => `Hoʻohui iā “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ke hoʻouka nei…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ʻAʻohe mea',
  noResults: 'ʻAʻohe mea i like',
  loading: 'Ke hoʻouka nei…',
  loadError: 'ʻAʻole hiki ke hoʻouka i nā mea',
  retry: 'Hoʻāʻo hou',
  searchLabel: 'Huli',
  selectAll: 'Koho i nā mea a pau',
  resultCount: { zero: 'ʻAʻohe hopena', one: '1 hopena', other: '{count} hopena' },
  selectionLimit: { one: 'Ua hōʻea i ka palena koho: {max}', other: 'Ua hōʻea i ka palena koho: {max}' },
  moved: { one: 'Ua hoʻoneʻe ʻia ʻo {label} i ke kūlana {position} o {count}', other: 'Ua hoʻoneʻe ʻia ʻo {label} i ke kūlana {position} o {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Nā manaʻo kōkua',
  noResults: 'ʻAʻohe hopena',
  loading: 'Ke hoʻouka nei…',
  loadError: 'ʻAʻole hiki ke hoʻouka i nā manaʻo kōkua',
});
