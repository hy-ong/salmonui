// Piedmontese text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// "element" and "risultà" do not change in the plural.
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Gnun risultà trovà',
  noData: 'Gnun-a opsion',
  loading: 'As caria…',
  loadError: 'La domanda a l’é falìa',
  retry: 'Prové torna',
  selectAll: 'Selessioné tut',
  deselectAll: 'Dëselessioné tut',
  clear: 'Polidé',
  removeValue: (label: string): string => `Gavé ${label}`,
  selectedCount: (count: number, _plural: Intl.LDMLPluralRule): string => `${count} element selessionà`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, _plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Gnun risultà' : `${count} risultà`),
  limitReached: (max: number): string => `Lìmit ëd selession rivà: ${max}`,
  search: 'Sërché',
  close: 'Saré',
  toggle: 'Mostré j’opsion',
  selectedValues: 'Valor selessionà',
  create: (text: string): string => `Gionté «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'As caria…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Gnun element',
  noResults: 'Gnun-a corispondensa trovà',
  loading: 'As caria…',
  loadError: 'Impossìbil carié j’element',
  retry: 'Prové torna',
  searchLabel: 'Sërché',
  selectAll: 'Selessioné tut',
  resultCount: { zero: 'Gnun risultà', other: '{count} risultà' },
  selectionLimit: { other: 'Lìmit ëd selession rivà: {max}' },
  moved: { other: '{label} bogià a la posission {position} ëd {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Sugeriment',
  noResults: 'Gnun risultà',
  loading: 'As caria…',
  loadError: 'Impossìbil carié ij sugeriment',
});
