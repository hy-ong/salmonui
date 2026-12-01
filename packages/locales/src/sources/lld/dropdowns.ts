// Ladin (Val Badia, the variety of the CLDR lld data) text of the
// @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Degun resultat ciafé',
  noData: 'Deguna opziun',
  loading: 'Ciariamënt…',
  loadError: 'La domanda n’é nia reussida',
  retry: 'Proé danü',
  selectAll: 'Selezioné düt',
  deselectAll: 'Desselezioné düt',
  clear: 'Svödé',
  removeValue: (label: string): string => `Tó demez: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `Seleziun: ${count} ${plural === 'one' ? 'elemënt' : 'elemënc'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Degun resultat' : `${count} ${plural === 'one' ? 'resultat' : 'resultac'}`),
  limitReached: (max: number): string => `Limit de seleziun rejunt (${max})`,
  search: 'Chirí',
  close: 'Stlüje',
  toggle: 'Mostré les opziuns',
  selectedValues: 'Valurs selezionades',
  create: (text: string): string => `Injunté «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ciariamënt…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Degun elemënt',
  noResults: 'Degun resultat ciafé',
  loading: 'Ciariamënt…',
  loadError: 'Impossibl de ciarié i elemënc',
  retry: 'Proé danü',
  searchLabel: 'Chirí',
  selectAll: 'Selezioné düt',
  resultCount: { zero: 'Degun resultat', one: '1 resultat', many: '{count} resultac', other: '{count} resultac' },
  selectionLimit: { one: 'Limit de seleziun rejunt ({max})', many: 'Limit de seleziun rejunt ({max})', other: 'Limit de seleziun rejunt ({max})' },
  moved: { one: 'Sposté: {label}, posiziun {position} de {count}', many: 'Sposté: {label}, posiziun {position} de {count}', other: 'Sposté: {label}, posiziun {position} de {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Propostes',
  noResults: 'Degun resultat',
  loading: 'Ciariamënt…',
  loadError: 'Impossibl de ciarié les propostes',
});
