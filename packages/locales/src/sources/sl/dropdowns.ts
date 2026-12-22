// Slovenian text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// `one`, `two` and `few` also cover 101, 102, 103, ..., so every form keeps its number.
const selected = (count: number, plural: Intl.LDMLPluralRule): string => {
  if (plural === 'one') return `Izbran ${count} element`;
  if (plural === 'two') return `Izbrana ${count} elementa`;
  if (plural === 'few') return `Izbrani ${count} elementi`;
  return `Izbranih ${count} elementov`;
};

const results = (plural: Intl.LDMLPluralRule): string => {
  if (plural === 'one') return 'rezultat';
  if (plural === 'two') return 'rezultata';
  if (plural === 'few') return 'rezultati';
  return 'rezultatov';
};

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Ni najdenih rezultatov',
  noData: 'Ni možnosti',
  loading: 'Nalaganje …',
  loadError: 'Zahteva ni uspela',
  retry: 'Poskusi znova',
  selectAll: 'Izberi vse',
  deselectAll: 'Počisti celoten izbor',
  clear: 'Počisti',
  removeValue: (label: string): string => `Odstrani: ${label}`,
  selectedCount: selected,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Ni rezultatov' : `${count} ${results(plural)}`),
  limitReached: (max: number): string => `Dosežena je omejitev izbora: ${max}`,
  search: 'Išči',
  close: 'Zapri',
  toggle: 'Pokaži možnosti',
  selectedValues: 'Izbrane vrednosti',
  create: (text: string): string => `Dodaj »${text}«`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Nalaganje …',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ni elementov',
  noResults: 'Ni najdenih zadetkov',
  loading: 'Nalaganje …',
  loadError: 'Elementov ni bilo mogoče naložiti',
  retry: 'Poskusi znova',
  searchLabel: 'Išči',
  selectAll: 'Izberi vse',
  resultCount: {
    zero: 'Ni rezultatov',
    one: '{count} rezultat',
    two: '{count} rezultata',
    few: '{count} rezultati',
    other: '{count} rezultatov',
  },
  selectionLimit: 'Dosežena je omejitev izbora: {max}',
  moved: '{label}: nov položaj {position} od {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Predlogi',
  noResults: 'Ni rezultatov',
  loading: 'Nalaganje …',
  loadError: 'Predlogov ni bilo mogoče naložiti',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Na voljo',
  targetList: 'Izbrani',
  moveToTarget: 'Premakni med izbrane',
  moveToSource: 'Vrni med razpoložljive',
  remove: 'Odstrani: {label}',
  selectAll: 'Izberi vse',
  searchLabel: 'Išči',
  noData: 'Ni elementov',
  noResults: 'Ni najdenih zadetkov',
  previousPage: 'Prejšnja stran',
  nextPage: 'Naslednja stran',
});
