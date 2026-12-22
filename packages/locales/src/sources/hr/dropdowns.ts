// Croatian text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nema rezultata',
  noData: 'Nema mogućnosti',
  loading: 'Učitavanje…',
  loadError: 'Zahtjev nije uspio',
  retry: 'Pokušaj ponovno',
  selectAll: 'Odaberi sve',
  deselectAll: 'Poništi odabir svega',
  clear: 'Očisti',
  removeValue: (label: string): string => `Ukloni: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    plural === 'one' ? `Odabrana ${count} stavka` : plural === 'few' ? `Odabrane ${count} stavke` : `Odabrano ${count} stavki`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Nema rezultata' : `${count} ${plural === 'one' ? 'rezultat' : 'rezultata'}`),
  limitReached: (max: number): string => `Dosegnuto je ograničenje odabira: ${max}`,
  search: 'Pretraži',
  close: 'Zatvori',
  toggle: 'Prikaži mogućnosti',
  selectedValues: 'Odabrane vrijednosti',
  create: (text: string): string => `Dodaj „${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Učitavanje…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nema stavki',
  noResults: 'Nema podudaranja',
  loading: 'Učitavanje…',
  loadError: 'Učitavanje stavki nije uspjelo',
  retry: 'Pokušaj ponovno',
  searchLabel: 'Pretraži',
  selectAll: 'Odaberi sve',
  resultCount: { zero: 'Nema rezultata', one: '{count} rezultat', few: '{count} rezultata', other: '{count} rezultata' },
  selectionLimit: 'Dosegnuto je ograničenje odabira: {max}',
  moved: '{label}: novi položaj {position} od {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Prijedlozi',
  noResults: 'Nema rezultata',
  loading: 'Učitavanje…',
  loadError: 'Učitavanje prijedloga nije uspjelo',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Dostupne',
  targetList: 'Odabrane',
  moveToTarget: 'Premjesti u odabrane',
  moveToSource: 'Vrati u dostupne',
  remove: 'Ukloni: {label}',
  selectAll: 'Odaberi sve',
  searchLabel: 'Pretraži',
  noData: 'Nema stavki',
  noResults: 'Nema podudaranja',
  previousPage: 'Prethodna stranica',
  nextPage: 'Sljedeća stranica',
});
