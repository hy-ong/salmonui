// Finnish text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Tuloksia ei löytynyt',
  noData: 'Ei vaihtoehtoja',
  loading: 'Ladataan…',
  loadError: 'Pyyntö epäonnistui',
  retry: 'Yritä uudelleen',
  selectAll: 'Valitse kaikki',
  deselectAll: 'Poista kaikki valinnat',
  clear: 'Tyhjennä',
  removeValue: (label: string): string => `Poista: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'kohde' : 'kohdetta'} valittu`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Ei tuloksia' : `${count} ${plural === 'one' ? 'tulos' : 'tulosta'}`),
  limitReached: (max: number): string => `Valintojen enimmäismäärä saavutettu (${max})`,
  search: 'Hae',
  close: 'Sulje',
  toggle: 'Näytä vaihtoehdot',
  selectedValues: 'Valitut arvot',
  create: (text: string): string => `Lisää ”${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ladataan…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ei kohteita',
  noResults: 'Osumia ei löytynyt',
  loading: 'Ladataan…',
  loadError: 'Kohteiden lataaminen epäonnistui',
  retry: 'Yritä uudelleen',
  searchLabel: 'Hae',
  selectAll: 'Valitse kaikki',
  resultCount: { zero: 'Ei tuloksia', one: '1 tulos', other: '{count} tulosta' },
  selectionLimit: 'Valintojen enimmäismäärä saavutettu ({max})',
  moved: '{label}: uusi sijainti {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Ehdotukset',
  noResults: 'Ei tuloksia',
  loading: 'Ladataan…',
  loadError: 'Ehdotusten lataaminen epäonnistui',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Saatavilla',
  targetList: 'Valitut',
  moveToTarget: 'Siirrä valittuihin',
  moveToSource: 'Palauta saatavilla oleviin',
  remove: 'Poista: {label}',
  selectAll: 'Valitse kaikki',
  searchLabel: 'Hae',
  noData: 'Ei kohteita',
  noResults: 'Osumia ei löytynyt',
  previousPage: 'Edellinen sivu',
  nextPage: 'Seuraava sivu',
});
