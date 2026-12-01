// Anii text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Ba ma ŋǝ bʊkɔ na',
  noData: 'Ajɔkɔ kǝ ma da na',
  loading: 'Kǝ tʊ…',
  loadError: 'Ʊtabʊ kǝ pɛɛpɛɛ',
  retry: 'Kɔɔ lee',
  selectAll: 'Tɔɔ ajɔkɔ',
  deselectAll: 'Pala ajɔkɔ',
  clear: 'Laa',
  removeValue: (label: string): string => `Laa ${label}`,
  selectedCount: (count: number): string => `Ajɔkɔ ba tɔɔ: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Ba ma ŋǝ bʊkɔ na' : `Ajɔkɔ: ${count}`),
  limitReached: (max: number): string => `Gajala: ${max}`,
  search: 'Jɛɛ',
  close: 'Rǝŋ',
  toggle: 'Ŋǝ ajɔkɔ',
  selectedValues: 'Ajɔkɔ ba tɔɔ',
  create: (text: string): string => `Pele “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Kǝ tʊ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ajɔkɔ kǝ ma da na',
  noResults: 'Ba ma ŋǝ bʊkɔ na',
  loading: 'Kǝ tʊ…',
  loadError: 'Ajɔkɔ ma tʊ na',
  retry: 'Kɔɔ lee',
  searchLabel: 'Jɛɛ',
  selectAll: 'Tɔɔ ajɔkɔ',
  resultCount: 'Ajɔkɔ: {count}',
  selectionLimit: 'Gajala: {max}',
  moved: 'Ba toŋo {label}: {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Ɩfáŋá',
  noResults: 'Ba ma ŋǝ bʊkɔ na',
  loading: 'Kǝ tʊ…',
  loadError: 'Ɩfáŋá ma tʊ na',
});
