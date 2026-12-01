// Ga text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Anaaa nɔ ko',
  noData: 'Nɔ ko bɛ ni ahalaa',
  loading: 'Eeba…',
  loadError: 'Sanebimɔ lɛ yeee omanye',
  retry: 'Bɔ mɔdɛŋ ekoŋŋ',
  selectAll: 'Hala fɛɛ',
  deselectAll: 'Jie halamɔ lɛ fɛɛ',
  clear: 'Jie fɛɛ',
  removeValue: (label: string): string => `Jie ${label}`,
  selectedCount: (count: number): string => `Ahala: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Nɔ ko bɛ' : `Nii ni anaa: ${count}`),
  limitReached: (max: number): string => `Halamɔ lɛ eshɛ naagbee: ${max}`,
  search: 'Tao',
  close: 'Ŋmɛ naa',
  toggle: 'Tsɔɔ nii ni ahalaa',
  selectedValues: 'Nii ni ahala',
  create: (text: string): string => `Fata “${text}” he`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Eeba…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nɔ ko bɛ',
  noResults: 'Anaaa nɔ ko ni kɛɛ',
  loading: 'Eeba…',
  loadError: 'Nii lɛ baaa',
  retry: 'Bɔ mɔdɛŋ ekoŋŋ',
  searchLabel: 'Tao',
  selectAll: 'Hala fɛɛ',
  resultCount: 'Nii ni anaa: {count}',
  selectionLimit: 'Halamɔ lɛ eshɛ naagbee: {max}',
  moved: 'Atsi {label} kɛtee he {position} yɛ {count} mli',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Ŋaawoi',
  noResults: 'Nɔ ko bɛ',
  loading: 'Eeba…',
  loadError: 'Ŋaawoi lɛ baaa',
});
