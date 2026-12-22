// Albanian text of the @salmonui/dropdowns families. "Element" and "rezultat"
// are masculine in the singular and feminine in the plural.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nuk u gjet asnjë rezultat',
  noData: 'Nuk ka opsione',
  loading: 'Po ngarkohet…',
  loadError: 'Kërkesa dështoi',
  retry: 'Provo përsëri',
  selectAll: 'Zgjidh të gjitha',
  deselectAll: 'Hiq zgjedhjen nga të gjitha',
  clear: 'Pastro',
  removeValue: (label: string): string => `Hiq: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'element i zgjedhur' : 'elemente të zgjedhura'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Asnjë rezultat' : `${count} ${plural === 'one' ? 'rezultat' : 'rezultate'}`),
  limitReached: (max: number): string => `U arrit kufiri i zgjedhjeve: ${max}`,
  search: 'Kërko',
  close: 'Mbyll',
  toggle: 'Shfaq opsionet',
  selectedValues: 'Vlerat e zgjedhura',
  create: (text: string): string => `Shto “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Po ngarkohet…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nuk ka elemente',
  noResults: 'Nuk u gjet asnjë përputhje',
  loading: 'Po ngarkohet…',
  loadError: 'Elementet nuk u ngarkuan dot',
  retry: 'Provo përsëri',
  searchLabel: 'Kërko',
  selectAll: 'Zgjidh të gjitha',
  resultCount: { zero: 'Asnjë rezultat', one: '1 rezultat', other: '{count} rezultate' },
  selectionLimit: 'U arrit kufiri i zgjedhjeve: {max}',
  moved: '{label}: pozicioni i ri {position} nga {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Sugjerime',
  noResults: 'Asnjë rezultat',
  loading: 'Po ngarkohet…',
  loadError: 'Sugjerimet nuk u ngarkuan dot',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Të disponueshme',
  targetList: 'Të zgjedhura',
  moveToTarget: 'Zhvendos te të zgjedhurat',
  moveToSource: 'Kthe te të disponueshmet',
  remove: 'Hiq: {label}',
  selectAll: 'Zgjidh të gjitha',
  searchLabel: 'Kërko',
  noData: 'Nuk ka elemente',
  noResults: 'Nuk u gjet asnjë përputhje',
  previousPage: 'Faqja e mëparshme',
  nextPage: 'Faqja tjetër',
});
