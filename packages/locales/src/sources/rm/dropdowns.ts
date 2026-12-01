// Romansh (Rumantsch Grischun) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nagins resultats chattads',
  noData: 'Naginas opziuns',
  loading: 'Chargiar…',
  loadError: 'La dumonda n’è betg reussida',
  retry: 'Empruvar anc ina giada',
  selectAll: 'Tscherner tut',
  deselectAll: 'Annullar la selecziun',
  clear: 'Svidar',
  removeValue: (label: string): string => `Allontanar: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'element tschernì' : 'elements tschernids'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Nagins resultats' : `${count} ${plural === 'one' ? 'resultat' : 'resultats'}`),
  limitReached: (max: number): string => `Cuntanschì la limita da selecziun (${max})`,
  search: 'Tschertgar',
  close: 'Serrar',
  toggle: 'Mussar las opziuns',
  selectedValues: 'Valurs tschernidas',
  create: (text: string): string => `Agiuntar «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Chargiar…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nagins elements',
  noResults: 'Nagins resultats chattads',
  loading: 'Chargiar…',
  loadError: 'Impussibel da chargiar ils elements',
  retry: 'Empruvar anc ina giada',
  searchLabel: 'Tschertgar',
  selectAll: 'Tscherner tut',
  resultCount: { zero: 'Nagins resultats', one: '1 resultat', other: '{count} resultats' },
  selectionLimit: { one: 'Cuntanschì la limita da selecziun ({max})', other: 'Cuntanschì la limita da selecziun ({max})' },
  moved: { one: 'Spustà: {label}, posiziun {position} da {count}', other: 'Spustà: {label}, posiziun {position} da {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Propostas',
  noResults: 'Nagins resultats',
  loading: 'Chargiar…',
  loadError: 'Impussibel da chargiar las propostas',
});
