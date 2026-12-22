// pl text of the @salmonui/dropdowns families (see ../pl.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// The counts follow a label, so they need no plural forms.
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Nie znaleziono wyników',
  noData: 'Brak opcji',
  loading: 'Ładowanie…',
  loadError: 'Żądanie nie powiodło się',
  retry: 'Spróbuj ponownie',
  selectAll: 'Zaznacz wszystko',
  deselectAll: 'Odznacz wszystko',
  clear: 'Wyczyść',
  removeValue: (label: string): string => `Usuń: ${label}`,
  selectedCount: (count: number): string => `Wybrano: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Brak wyników' : `Liczba wyników: ${count}`),
  limitReached: (max: number): string => `Osiągnięto limit wyboru: ${max}`,
  search: 'Szukaj',
  close: 'Zamknij',
  toggle: 'Pokaż opcje',
  selectedValues: 'Wybrane wartości',
  create: (text: string): string => `Dodaj „${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ładowanie…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Brak elementów',
  noResults: 'Nie znaleziono dopasowań',
  loading: 'Ładowanie…',
  loadError: 'Nie udało się załadować elementów',
  retry: 'Spróbuj ponownie',
  searchLabel: 'Szukaj',
  selectAll: 'Zaznacz wszystko',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Brak wyników', one: '{count} wynik', few: '{count} wyniki', many: '{count} wyników', other: '{count} wyniku' }),
  selectionLimit: 'Osiągnięto limit wyboru: {max}',
  moved: 'Przeniesiono: {label}. Pozycja {position} z {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Sugestie',
  noResults: 'Brak wyników',
  loading: 'Ładowanie…',
  loadError: 'Nie udało się załadować sugestii',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Dostępne',
  targetList: 'Wybrane',
  moveToTarget: 'Przenieś do wybranych',
  moveToSource: 'Przenieś do dostępnych',
  remove: 'Usuń: {label}',
  selectAll: 'Zaznacz wszystko',
  searchLabel: 'Szukaj',
  noData: 'Brak elementów',
  noResults: 'Nie znaleziono dopasowań',
  previousPage: 'Poprzednia strona',
  nextPage: 'Następna strona',
});
