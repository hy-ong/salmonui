// Faroese text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Eingi úrslit funnin',
  noData: 'Eingir møguleikar',
  loading: 'Lesur inn…',
  loadError: 'Umbønin miseydnaðist',
  retry: 'Royn aftur',
  selectAll: 'Vel alt',
  deselectAll: 'Tak alt úr vali',
  clear: 'Rudda',
  removeValue: (label: string): string => `Tak burtur: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `${count} lutur valdur` : `${count} lutir valdir`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Eingi úrslit' : `${count} úrslit`),
  limitReached: (max: number): string => `Hámark fyri val er nátt: ${max}`,
  search: 'Leita',
  close: 'Lat aftur',
  toggle: 'Vís møguleikar',
  selectedValues: 'Vald virði',
  create: (text: string): string => `Legg afturat: „${text}“`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Lesur inn…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Eingir lutir',
  noResults: 'Einki samsvar',
  loading: 'Lesur inn…',
  loadError: 'Lutirnir kundu ikki lesast inn',
  retry: 'Royn aftur',
  searchLabel: 'Leita',
  selectAll: 'Vel alt',
  resultCount: { zero: 'Eingi úrslit', one: '{count} úrslit', other: '{count} úrslit' },
  selectionLimit: 'Hámark fyri val er nátt: {max}',
  moved: 'Flutt: {label}, støði {position} av {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Uppskot',
  noResults: 'Eingi úrslit',
  loading: 'Lesur inn…',
  loadError: 'Uppskotini kundu ikki lesast inn',
});
