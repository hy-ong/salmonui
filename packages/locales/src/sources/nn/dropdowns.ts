// Norwegian Nynorsk text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Fann ingen resultat',
  noData: 'Ingen alternativ',
  loading: 'Lastar inn …',
  loadError: 'Førespurnaden var mislykka',
  retry: 'Prøv igjen',
  selectAll: 'Vel alle',
  deselectAll: 'Fjern alle vala',
  clear: 'Tøm',
  removeValue: (label: string): string => `Fjern ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} element ${plural === 'one' ? 'er valt' : 'er valde'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Ingen resultat' : `${count} resultat`),
  limitReached: (max: number): string => `Grensa for utvalet er nådd: ${max}`,
  search: 'Søk',
  close: 'Lukk',
  toggle: 'Vis alternativa',
  selectedValues: 'Valde verdiar',
  create: (text: string): string => `Legg til «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Lastar inn …',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ingen element',
  noResults: 'Fann ingen treff',
  loading: 'Lastar inn …',
  loadError: 'Kunne ikkje laste inn elementa',
  retry: 'Prøv igjen',
  searchLabel: 'Søk',
  selectAll: 'Vel alle',
  resultCount: { zero: 'Ingen resultat', one: '1 resultat', other: '{count} resultat' },
  selectionLimit: 'Grensa for utvalet er nådd: {max}',
  moved: '{label} er flytta til plass {position} av {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Forslag',
  noResults: 'Ingen resultat',
  loading: 'Lastar inn …',
  loadError: 'Kunne ikkje laste inn forslaga',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Tilgjengelege',
  targetList: 'Valde',
  moveToTarget: 'Flytt til valde',
  moveToSource: 'Flytt til tilgjengelege',
  remove: 'Fjern {label}',
  selectAll: 'Vel alle',
  searchLabel: 'Søk',
  noData: 'Ingen element',
  noResults: 'Fann ingen treff',
  previousPage: 'Førre side',
  nextPage: 'Neste side',
});
