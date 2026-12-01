// Kinyarwanda text of the @salmonui/dropdowns families. The functions choose
// the noun class by the number itself (1: igisubizo, otherwise ibisubizo).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nta bisubizo byabonetse',
  noData: 'Nta mahitamo',
  loading: 'Birimo gupakirwa…',
  loadError: 'Icyifuzo cyanze',
  retry: 'Ongera ugerageze',
  selectAll: 'Hitamo byose',
  deselectAll: 'Kuraho amahitamo yose',
  clear: 'Siba',
  removeValue: (label: string): string => `Kuraho ${label}`,
  selectedCount: (count: number): string => (count === 1 ? 'Ikintu 1 cyatoranyijwe' : `Ibintu ${count} byatoranyijwe`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Nta bisubizo' : count === 1 ? 'Igisubizo 1' : `Ibisubizo ${count}`),
  limitReached: (max: number): string => `Umubare ntarengwa w'ibyatoranywa wagezweho: ${max}`,
  search: 'Shakisha',
  close: 'Funga',
  toggle: 'Erekana amahitamo',
  selectedValues: 'Ibyatoranyijwe',
  create: (text: string): string => `Ongeraho “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Birimo gupakirwa…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nta bintu',
  noResults: 'Nta bihuye byabonetse',
  loading: 'Birimo gupakirwa…',
  loadError: 'Ibintu ntibyashoboye gupakirwa',
  retry: 'Ongera ugerageze',
  searchLabel: 'Shakisha',
  selectAll: 'Hitamo byose',
  resultCount: { zero: 'Nta bisubizo', other: 'Ibisubizo: {count}' },
  selectionLimit: { other: "Umubare ntarengwa w'ibyatoranywa wagezweho: {max}" },
  moved: { other: 'Byimuwe: {label}; umwanya {position} kuri {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Ibyifuzo',
  noResults: 'Nta bisubizo',
  loading: 'Birimo gupakirwa…',
  loadError: 'Ibyifuzo ntibyashoboye gupakirwa',
});
