// Luxembourgish (Lëtzebuergesch) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Keng Resultater fonnt',
  noData: 'Keng Optiounen',
  loading: 'Gëtt gelueden…',
  loadError: 'D’Ufro ass feelgeschloen',
  retry: 'Nach eng Kéier probéieren',
  selectAll: 'Alles auswielen',
  deselectAll: 'Auswiel ophiewen',
  clear: 'Läschen',
  removeValue: (label: string): string => `Ewechhuelen: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'Element ausgewielt' : 'Elementer ausgewielt'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Keng Resultater' : `${count} ${plural === 'one' ? 'Resultat' : 'Resultater'}`),
  limitReached: (max: number): string => `Auswiellimit erreecht (${max})`,
  search: 'Sichen',
  close: 'Zoumaachen',
  toggle: 'Optioune weisen',
  selectedValues: 'Ausgewielte Wäerter',
  create: (text: string): string => `„${text}“ derbäisetzen`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Gëtt gelueden…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Keng Elementer',
  noResults: 'Keng Treffer fonnt',
  loading: 'Gëtt gelueden…',
  loadError: 'D’Elementer konnten net geluede ginn',
  retry: 'Nach eng Kéier probéieren',
  searchLabel: 'Sichen',
  selectAll: 'Alles auswielen',
  resultCount: { zero: 'Keng Resultater', one: '{count} Resultat', other: '{count} Resultater' },
  selectionLimit: { one: 'Auswiellimit erreecht ({max})', other: 'Auswiellimit erreecht ({max})' },
  moved: { one: 'Verréckelt: {label}, Positioun {position} vun {count}', other: 'Verréckelt: {label}, Positioun {position} vun {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Virschléi',
  noResults: 'Keng Resultater',
  loading: 'Gëtt gelueden…',
  loadError: 'D’Virschléi konnten net geluede ginn',
});
