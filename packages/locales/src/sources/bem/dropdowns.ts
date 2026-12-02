// Bemba (Ichibemba) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Tapali ifyasangwa',
  noData: 'Tapali ifyakusalapo',
  loading: 'Fileisa…',
  loadError: 'Ukulomba kwafilwa',
  retry: 'Eshapo na kabili',
  selectAll: 'Sala fyonse',
  deselectAll: 'Lekelela fyonse',
  clear: 'Fufuta',
  removeValue: (label: string): string => `Fumyapo: ${label}`,
  selectedCount: (count: number): string => `Ifyasalwa: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Tapali ifyasangwa' : `Ifyasangwa: ${count}`),
  limitReached: (max: number): string => `Mwafika pa mpela ya kusala: ${max}`,
  search: 'Fwaya',
  close: 'Isala',
  toggle: 'Langa ifyakusalapo',
  selectedValues: 'Ifyasalwa',
  create: (text: string): string => `Lundapo: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Fileisa…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Tapali ifintu',
  noResults: 'Tapali ifyalingana',
  loading: 'Fileisa…',
  loadError: 'Ukufikisha ifintu kwafilwa',
  retry: 'Eshapo na kabili',
  searchLabel: 'Fwaya',
  selectAll: 'Sala fyonse',
  resultCount: { one: 'Icasangwa {count}', other: 'Ifyasangwa: {count}' },
  selectionLimit: 'Mwafika pa mpela ya kusala: {max}',
  moved: '{label}: pa ncende {position} pa {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Ifyakupandako amano',
  noResults: 'Tapali ifyasangwa',
  loading: 'Fileisa…',
  loadError: 'Ifyakupandako amano tafyafikile',
});
