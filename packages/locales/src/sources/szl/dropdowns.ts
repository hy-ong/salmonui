// Silesian text of the @salmonui/dropdowns families (Ślabikŏrz spelling).
// Counts read as "label: number", so no text depends on the plural form.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Niy ma wynikōw',
  noData: 'Niy ma ôpcyji',
  loading: 'Wczytowanie…',
  loadError: 'Zapytanie sie niy podarziło',
  retry: 'Sprōbuj zaś',
  selectAll: 'Wybier wszyjsko',
  deselectAll: 'Ôdznacz wszyjsko',
  clear: 'Wypucuj',
  removeValue: (label: string): string => `Wyciep: ${label}`,
  selectedCount: (count: number): string => `Wybrane: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Niy ma wynikōw' : `Wyniki: ${count}`),
  limitReached: (max: number): string => `Dosiōngniynty limit wyboru: ${max}`,
  search: 'Szukej',
  close: 'Zawrzij',
  toggle: 'Pokŏż ôpcyje',
  selectedValues: 'Wybrane werty',
  create: (text: string): string => `Dodej „${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Wczytowanie…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Niy ma elymyntōw',
  noResults: 'Niy ma pasujōncych',
  loading: 'Wczytowanie…',
  loadError: 'Niy idzie wczytać elymyntōw',
  retry: 'Sprōbuj zaś',
  searchLabel: 'Szukej',
  selectAll: 'Wybier wszyjsko',
  resultCount: { zero: 'Niy ma wynikōw', other: 'Wyniki: {count}' },
  selectionLimit: 'Dosiōngniynty limit wyboru: {max}',
  moved: '{label}: przeniesiōne, pozycyjo {position} z {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Podpowiedzi',
  noResults: 'Niy ma wynikōw',
  loading: 'Wczytowanie…',
  loadError: 'Niy idzie wczytać podpowiedzi',
});
