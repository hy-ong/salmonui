// da text of the @salmonui/dropdowns families (see ../da.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Der blev ikke fundet nogen resultater',
  noData: 'Ingen valgmuligheder',
  loading: 'Indlæser…',
  loadError: 'Anmodningen mislykkedes',
  retry: 'Prøv igen',
  selectAll: 'Markér alle',
  deselectAll: 'Fjern markering af alle',
  clear: 'Ryd',
  removeValue: (label: string): string => `Fjern ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'element' : 'elementer'} markeret`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Ingen resultater' : `${count} ${plural === 'one' ? 'resultat' : 'resultater'}`),
  limitReached: (max: number): string => `Grænsen for antal valg er nået: ${max}`,
  search: 'Søg',
  close: 'Luk',
  toggle: 'Vis valgmuligheder',
  selectedValues: 'Valgte værdier',
  create: (text: string): string => `Tilføj "${text}"`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Indlæser…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ingen elementer',
  noResults: 'Der blev ikke fundet nogen match',
  loading: 'Indlæser…',
  loadError: 'Elementerne kunne ikke indlæses',
  retry: 'Prøv igen',
  searchLabel: 'Søg',
  selectAll: 'Markér alle',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Ingen resultater', one: '{count} resultat', other: '{count} resultater' }),
  selectionLimit: 'Grænsen for antal valg er nået: {max}',
  moved: '{label} er flyttet til position {position} af {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Forslag',
  noResults: 'Ingen resultater',
  loading: 'Indlæser…',
  loadError: 'Forslagene kunne ikke indlæses',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Tilgængelige',
  targetList: 'Valgte',
  moveToTarget: 'Flyt til valgte',
  moveToSource: 'Flyt til tilgængelige',
  remove: 'Fjern {label}',
  selectAll: 'Markér alle',
  searchLabel: 'Søg',
  noData: 'Ingen elementer',
  noResults: 'Der blev ikke fundet nogen match',
  previousPage: 'Forrige side',
  nextPage: 'Næste side',
});
