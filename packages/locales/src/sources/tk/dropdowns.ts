// Turkmen text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Hiç hili netije tapylmady',
  noData: 'Saýlama ýok',
  loading: 'Ýüklenýär…',
  loadError: 'Talap ýerine ýetirilmedi',
  retry: 'Täzeden synanyş',
  selectAll: 'Hemmesini saýla',
  deselectAll: 'Hemmesiniň saýlawyny aýyr',
  clear: 'Arassala',
  removeValue: (label: string): string => `Aýyr: ${label}`,
  selectedCount: (count: number): string => `${count} element saýlandy`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Netije ýok' : `${count} netije`),
  limitReached: (max: number): string => `Saýlama çägine ýetildi: ${max}`,
  search: 'Gözle',
  close: 'Ýap',
  toggle: 'Saýlamalary görkez',
  selectedValues: 'Saýlanan bahalar',
  create: (text: string): string => `Goş: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ýüklenýär…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Element ýok',
  noResults: 'Gabat gelýän element tapylmady',
  loading: 'Ýüklenýär…',
  loadError: 'Elementleri ýükläp bolmady',
  retry: 'Täzeden synanyş',
  searchLabel: 'Gözle',
  selectAll: 'Hemmesini saýla',
  resultCount: { zero: 'Netije ýok', one: '{count} netije', other: '{count} netije' },
  selectionLimit: 'Saýlama çägine ýetildi: {max}',
  moved: 'Süýşürildi: {label}. Orny: {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Teklipler',
  noResults: 'Netije ýok',
  loading: 'Ýüklenýär…',
  loadError: 'Teklipleri ýükläp bolmady',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Elýeterli',
  targetList: 'Saýlanan',
  moveToTarget: 'Saýlananlara geçir',
  moveToSource: 'Elýeterlilere gaýtar',
  remove: 'Aýyr: {label}',
  selectAll: 'Hemmesini saýla',
  searchLabel: 'Gözle',
  noData: 'Element ýok',
  noResults: 'Gabat gelýän element tapylmady',
  previousPage: 'Öňki sahypa',
  nextPage: 'Indiki sahypa',
});
