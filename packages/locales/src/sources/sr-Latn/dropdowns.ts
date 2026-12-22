// Serbian (Latin, Ekavian) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// "1 stavka", "2 stavke", "5 stavki": the participle agrees with the noun.
function selectedCount(count: number, plural: Intl.LDMLPluralRule): string {
  if (plural === 'one') return `Izabrana je ${count} stavka`;
  if (plural === 'few') return `Izabrane su ${count} stavke`;
  return `Izabrano je ${count} stavki`;
}

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nema rezultata',
  noData: 'Nema opcija',
  loading: 'Učitavanje…',
  loadError: 'Zahtev nije uspeo',
  retry: 'Pokušaj ponovo',
  selectAll: 'Izaberi sve',
  deselectAll: 'Poništi ceo izbor',
  clear: 'Obriši',
  removeValue: (label: string): string => `Ukloni: ${label}`,
  selectedCount,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Nema rezultata' : `${count} ${plural === 'one' ? 'rezultat' : 'rezultata'}`,
  limitReached: (max: number): string => `Dostignut je najveći dozvoljeni broj izbora: ${max}`,
  search: 'Pretraži',
  close: 'Zatvori',
  toggle: 'Prikaži opcije',
  selectedValues: 'Izabrane vrednosti',
  create: (text: string): string => `Dodaj „${text}“`,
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
  loadError: 'Učitavanje stavki nije uspelo',
  retry: 'Pokušaj ponovo',
  searchLabel: 'Pretraga',
  selectAll: 'Izaberi sve',
  resultCount: {
    zero: 'Nema rezultata',
    one: '{count} rezultat',
    few: '{count} rezultata',
    other: '{count} rezultata',
  },
  selectionLimit: 'Dostignut je najveći dozvoljeni broj izbora: {max}',
  moved: '{label}: premešteno na poziciju {position} od {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Predlozi',
  noResults: 'Nema rezultata',
  loading: 'Učitavanje…',
  loadError: 'Učitavanje predloga nije uspelo',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Dostupne',
  targetList: 'Izabrane',
  moveToTarget: 'Premesti u izabrane',
  moveToSource: 'Vrati u dostupne',
  remove: 'Ukloni: {label}',
  selectAll: 'Izaberi sve',
  searchLabel: 'Pretraga',
  noData: 'Nema stavki',
  noResults: 'Nema podudaranja',
  previousPage: 'Prethodna stranica',
  nextPage: 'Sledeća stranica',
});
