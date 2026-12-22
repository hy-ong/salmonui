// Icelandic text of the @salmonui/dropdowns families. `one` also covers 21,
// 31, ..., so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Engar niðurstöður fundust',
  noData: 'Engir valkostir',
  loading: 'Hleður…',
  loadError: 'Beiðnin mistókst',
  retry: 'Reyna aftur',
  selectAll: 'Velja allt',
  deselectAll: 'Afvelja allt',
  clear: 'Hreinsa',
  removeValue: (label: string): string => `Fjarlægja: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} atriði ${plural === 'one' ? 'valið' : 'valin'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Engar niðurstöður' : `${count} ${plural === 'one' ? 'niðurstaða' : 'niðurstöður'}`),
  limitReached: (max: number): string => `Hámarksfjölda valinna atriða náð: ${max}`,
  search: 'Leita',
  close: 'Loka',
  toggle: 'Sýna valkosti',
  selectedValues: 'Valin gildi',
  create: (text: string): string => `Bæta við „${text}“`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Hleður…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Engin atriði',
  noResults: 'Ekkert fannst sem passar',
  loading: 'Hleður…',
  loadError: 'Ekki tókst að sækja atriði',
  retry: 'Reyna aftur',
  searchLabel: 'Leita',
  selectAll: 'Velja allt',
  resultCount: { zero: 'Engar niðurstöður', one: '{count} niðurstaða', other: '{count} niðurstöður' },
  selectionLimit: 'Hámarksfjölda valinna atriða náð: {max}',
  moved: '{label}: fært í sæti {position} af {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Tillögur',
  noResults: 'Engar niðurstöður',
  loading: 'Hleður…',
  loadError: 'Ekki tókst að sækja tillögur',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Í boði',
  targetList: 'Valin',
  moveToTarget: 'Færa í valin',
  moveToSource: 'Færa aftur í tiltæk',
  remove: 'Fjarlægja: {label}',
  selectAll: 'Velja allt',
  searchLabel: 'Leita',
  noData: 'Engin atriði',
  noResults: 'Ekkert fannst sem passar',
  previousPage: 'Fyrri síða',
  nextPage: 'Næsta síða',
});
