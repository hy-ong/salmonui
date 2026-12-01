// Lombard (Western Lombard, in the classical Milanese-based spelling of the
// CLDR lmo data) text of the @salmonui/dropdowns families. "element" and
// "resultaa" do not change in the plural.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nissun resultaa trovaa',
  noData: 'Nissuna opzion',
  loading: 'Dree a cargà…',
  loadError: 'La domanda l’è andada mal',
  retry: 'Provà anmò',
  selectAll: 'Selezionà tutt',
  deselectAll: 'Deselezionà tutt',
  clear: 'Svoeujà',
  removeValue: (label: string): string => `Toeu via: ${label}`,
  selectedCount: (count: number, _plural: Intl.LDMLPluralRule): string => `Selezion: ${count} element`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, _plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Nissun resultaa' : `${count} resultaa`),
  limitReached: (max: number): string => `Limit de selezion rivaa (${max})`,
  search: 'Cercà',
  close: 'Serrà',
  toggle: 'Fà vedè i opzion',
  selectedValues: 'Valor selezionaa',
  create: (text: string): string => `Giontà «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Dree a cargà…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nissun element',
  noResults: 'Nissun resultaa trovaa',
  loading: 'Dree a cargà…',
  loadError: 'Impossibil cargà i element',
  retry: 'Provà anmò',
  searchLabel: 'Cercà',
  selectAll: 'Selezionà tutt',
  resultCount: { zero: 'Nissun resultaa', other: '{count} resultaa' },
  selectionLimit: { other: 'Limit de selezion rivaa ({max})' },
  moved: { other: 'Spostaa: {label}, posizion {position} de {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suggeriment',
  noResults: 'Nissun resultaa',
  loading: 'Dree a cargà…',
  loadError: 'Impossibil cargà i suggeriment',
});
