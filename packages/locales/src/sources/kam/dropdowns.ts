// Kamba (Kikamba) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Vai kĩndũ kyoneka',
  noData: 'Vai nzĩa',
  loading: 'Nĩkũetwa…',
  loadError: 'Kũkũlya kwalea',
  retry: 'Tata ingĩ',
  selectAll: 'Sakua syonthe',
  deselectAll: 'Eka kũsakua syonthe',
  clear: 'Theusya',
  removeValue: (label: string): string => `Veta ${label}`,
  selectedCount: (count: number): string => (count === 1 ? 'Kĩndũ kĩmwe kyasakuwa' : `Syĩndũ ${count} syasakuwa`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Vai kĩndũ kyoneka' : count === 1 ? 'Kĩndũ kĩmwe kyoneka' : `Syĩndũ ${count} syoneka`),
  limitReached: (max: number): string => `Wavikia mũthya wa ũsakuo: ${max}`,
  search: 'Mantha',
  close: 'Vinga',
  toggle: 'Onya nzĩa',
  selectedValues: 'Syĩndũ syasakuwa',
  create: (text: string): string => `Ongela “${text}”`,
});

export const select = dropdown;

export const combobox = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Nĩkũetwa…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Vai syĩndũ',
  noResults: 'Vai kĩndũ kyoneka',
  loading: 'Nĩkũetwa…',
  loadError: 'Kwetwa kwa syĩndũ kwalea',
  retry: 'Tata ingĩ',
  searchLabel: 'Mantha',
  selectAll: 'Sakua syonthe',
  resultCount: { zero: 'Vai kĩndũ kyoneka', other: 'Syĩndũ syoneka: {count}' },
  selectionLimit: { other: 'Wavikia mũthya wa ũsakuo: {max}' },
  moved: { other: '{label}: vaa {position} katĩ wa {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Mawĩkĩo',
  noResults: 'Vai kĩndũ kyoneka',
  loading: 'Nĩkũetwa…',
  loadError: 'Kwetwa kwa mawĩkĩo kwalea',
});
