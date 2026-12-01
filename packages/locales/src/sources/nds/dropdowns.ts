// Low German text of the @salmonui/dropdowns families. CLDR has no Low German
// plural rules, so counts read the same for every number.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nix funnen',
  noData: 'Keen Optschonen',
  loading: 'Warrt laadt…',
  loadError: 'De Anfraag hett nich klappt',
  retry: 'Nochmaal versöken',
  selectAll: 'All utwählen',
  deselectAll: 'Utwahl rutnehmen',
  clear: 'Leddig maken',
  removeValue: (label: string): string => `Rutnehmen: ${label}`,
  selectedCount: (count: number): string => `Utwählt: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Keen Resultaten' : `Resultaten: ${count}`),
  limitReached: (max: number): string => `Grenz för de Utwahl (${max}) is langt`,
  search: 'Söken',
  close: 'Tomaken',
  toggle: 'Optschonen wiesen',
  selectedValues: 'Utwählt Weerten',
  create: (text: string): string => `„${text}“ tofögen`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Warrt laadt…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Keen Elementen',
  noResults: 'Nix Passens funnen',
  loading: 'Warrt laadt…',
  loadError: 'Elementen kunnen nich laadt warrn',
  retry: 'Nochmaal versöken',
  searchLabel: 'Söken',
  selectAll: 'All utwählen',
  resultCount: { zero: 'Keen Resultaten', other: 'Resultaten: {count}' },
  selectionLimit: 'Grenz för de Utwahl ({max}) is langt',
  moved: '{label}: Positschoon {position} vun {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Vörslääg',
  noResults: 'Keen Resultaten',
  loading: 'Warrt laadt…',
  loadError: 'Vörslääg kunnen nich laadt warrn',
});
