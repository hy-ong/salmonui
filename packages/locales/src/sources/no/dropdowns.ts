// Norwegian (Bokmål) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Fant ingen resultater',
  noData: 'Ingen alternativer',
  loading: 'Laster inn …',
  loadError: 'Forespørselen mislyktes',
  retry: 'Prøv på nytt',
  selectAll: 'Velg alle',
  deselectAll: 'Opphev alle valg',
  clear: 'Tøm',
  removeValue: (label: string): string => `Fjern ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'element' : 'elementer'} er valgt`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Ingen resultater' : `${count} ${plural === 'one' ? 'resultat' : 'resultater'}`),
  limitReached: (max: number): string => `Grensen på ${max} valg er nådd`,
  search: 'Søk',
  close: 'Lukk',
  toggle: 'Vis alternativer',
  selectedValues: 'Valgte verdier',
  create: (text: string): string => `Legg til «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Laster inn …',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ingen elementer',
  noResults: 'Fant ingen treff',
  loading: 'Laster inn …',
  loadError: 'Kunne ikke laste inn elementer',
  retry: 'Prøv på nytt',
  searchLabel: 'Søk',
  selectAll: 'Velg alle',
  resultCount: { zero: 'Ingen resultater', one: '1 resultat', other: '{count} resultater' },
  selectionLimit: 'Grensen på {max} valg er nådd',
  moved: '{label} er flyttet til plass {position} av {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Forslag',
  noResults: 'Ingen resultater',
  loading: 'Laster inn …',
  loadError: 'Kunne ikke laste inn forslag',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Tilgjengelige',
  targetList: 'Valgte',
  moveToTarget: 'Flytt til valgte',
  moveToSource: 'Flytt til tilgjengelige',
  remove: 'Fjern {label}',
  selectAll: 'Velg alle',
  searchLabel: 'Søk',
  noData: 'Ingen elementer',
  noResults: 'Fant ingen treff',
  previousPage: 'Forrige side',
  nextPage: 'Neste side',
});
