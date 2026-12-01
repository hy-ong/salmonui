// Ligurian (Genoese, official spelling of the Académia Ligùstica do Brénno)
// text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nisciun resultato trovou',
  noData: 'Nisciunn-a opçion',
  loading: 'Caregamento…',
  loadError: 'Domanda fallia',
  retry: 'Provâ torna',
  selectAll: 'Seleçionâ tutto',
  deselectAll: 'Deseleçionâ tutto',
  clear: 'Netezzâ',
  removeValue: (label: string): string => `Levâ: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'elemento seleçionou' : 'elementi seleçionæ'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Nisciun resultato' : `${count} ${plural === 'one' ? 'resultato' : 'resultati'}`),
  limitReached: (max: number): string => `Limite de seleçion arivou (${max})`,
  search: 'Çercâ',
  close: 'Særâ',
  toggle: 'Mostrâ e opçioin',
  selectedValues: 'Valoî seleçionæ',
  create: (text: string): string => `Azonze «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Caregamento…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nisciun elemento',
  noResults: 'Nisciunn-a corispondensa trovâ',
  loading: 'Caregamento…',
  loadError: 'No l’é stæto poscibile caregâ i elementi',
  retry: 'Provâ torna',
  searchLabel: 'Çercâ',
  selectAll: 'Seleçionâ tutto',
  resultCount: { zero: 'Nisciun resultato', one: '{count} resultato', other: '{count} resultati' },
  selectionLimit: { one: 'Limite de seleçion arivou ({max})', other: 'Limite de seleçion arivou ({max})' },
  moved: { one: 'Mesciou: {label}, poxiçion {position} de {count}', other: 'Mesciou: {label}, poxiçion {position} de {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Conseggi',
  noResults: 'Nisciun resultato',
  loading: 'Caregamento…',
  loadError: 'No l’é stæto poscibile caregâ i conseggi',
});
