// Kölsch (Colognian, Akademie för uns kölsche Sproch spelling) text of the
// @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nix jefunge',
  noData: 'Kei Optione',
  loading: 'Weed jelade…',
  loadError: 'De Aanfrooch hät nit jeklapp',
  retry: 'Noch ens versöke',
  selectAll: 'Alles uswähle',
  deselectAll: 'Uswahl ophevve',
  clear: 'Leddich maache',
  removeValue: (label: string): string => `Fottnemme: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'Element' : 'Elemente'} usjewählt`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Nix jefunge' : `${count} ${plural === 'one' ? 'Erjebnis' : 'Erjebnisse'}`),
  limitReached: (max: number): string => `Mih wie ${max} jeiht nit`,
  search: 'Söke',
  close: 'Zomaache',
  toggle: 'Optione zeije',
  selectedValues: 'Usjewählte Wääte',
  create: (text: string): string => `Dozodun: „${text}“`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Weed jelade…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Kei Elemente',
  noResults: 'Nix jefunge',
  loading: 'Weed jelade…',
  loadError: 'De Elemente kunnte nit jelade wääde',
  retry: 'Noch ens versöke',
  searchLabel: 'Söke',
  selectAll: 'Alles uswähle',
  resultCount: { zero: 'Nix jefunge', one: '{count} Erjebnis', other: '{count} Erjebnisse' },
  selectionLimit: { zero: 'Mih wie {max} jeiht nit', one: 'Mih wie {max} jeiht nit', other: 'Mih wie {max} jeiht nit' },
  moved: { zero: '{label} verschovve op Plaatz {position} vun {count}', one: '{label} verschovve op Plaatz {position} vun {count}', other: '{label} verschovve op Plaatz {position} vun {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Vörschläch',
  noResults: 'Nix jefunge',
  loading: 'Weed jelade…',
  loadError: 'De Vörschläch kunnte nit jelade wääde',
});
