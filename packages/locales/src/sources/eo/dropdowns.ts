// Esperanto text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Neniu rezulto trovita',
  noData: 'Neniu opcio',
  loading: 'Ŝargado…',
  loadError: 'La peto malsukcesis',
  retry: 'Reprovi',
  selectAll: 'Elekti ĉion',
  deselectAll: 'Malelekti ĉion',
  clear: 'Vakigi',
  removeValue: (label: string): string => `Forigi: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `${count} ero elektita` : `${count} eroj elektitaj`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Neniu rezulto' : `${count} ${plural === 'one' ? 'rezulto' : 'rezultoj'}`),
  limitReached: (max: number): string => `Elektolimo atingita: ${max}`,
  search: 'Serĉi',
  close: 'Fermi',
  toggle: 'Montri opciojn',
  selectedValues: 'Elektitaj valoroj',
  create: (text: string): string => `Aldoni: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ŝargado…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Neniu ero',
  noResults: 'Neniu kongruo trovita',
  loading: 'Ŝargado…',
  loadError: 'Malsukcesis ŝargi la erojn',
  retry: 'Reprovi',
  searchLabel: 'Serĉi',
  selectAll: 'Elekti ĉion',
  resultCount: { zero: 'Neniu rezulto', one: '{count} rezulto', other: '{count} rezultoj' },
  selectionLimit: 'Elektolimo atingita: {max}',
  moved: '{label}: nova pozicio {position} el {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Proponoj',
  noResults: 'Neniu rezulto',
  loading: 'Ŝargado…',
  loadError: 'Ne eblis ŝargi la proponojn',
});
