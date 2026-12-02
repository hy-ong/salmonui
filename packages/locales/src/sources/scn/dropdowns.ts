// Sicilian text of the @salmonui/dropdowns families. Sicilian plural categories
// are one, many and other; "many" (a million and up) puts "di" before the noun.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Nuddu risultatu',
  noData: 'Nudda opzioni',
  loading: 'Carricamentu…',
  loadError: 'Addumannata fallita',
  retry: 'Prova arrè',
  selectAll: 'Scegghi tutti',
  deselectAll: 'Leva tutta a scelta',
  clear: 'Scancella',
  removeValue: (label: string): string => `Leva ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    plural === 'one' ? `${count} elementu scigghiutu` : plural === 'many' ? `${count} di elementi scigghiuti` : `${count} elementi scigghiuti`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Nuddu risultatu' : plural === 'one' ? `${count} risultatu` : plural === 'many' ? `${count} di risultati` : `${count} risultati`,
  limitReached: (max: number): string => `Arrivatu ô lìmiti di scelta (${max})`,
  search: 'Cerca',
  close: 'Chiùi',
  toggle: 'Ammustra l’opzioni',
  selectedValues: 'Valuri scigghiuti',
  create: (text: string): string => `Agghiunci “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Carricamentu…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nuddu elementu',
  noResults: 'Nudda currispunnenza',
  loading: 'Carricamentu…',
  loadError: 'Nun si pòttiru carricari l’elementi',
  retry: 'Prova arrè',
  searchLabel: 'Cerca',
  selectAll: 'Scegghi tutti',
  resultCount: { zero: 'Nuddu risultatu', one: '{count} risultatu', many: '{count} di risultati', other: '{count} risultati' },
  selectionLimit: { one: 'Arrivatu ô lìmiti di scelta ({max})', many: 'Arrivatu ô lìmiti di scelta ({max})', other: 'Arrivatu ô lìmiti di scelta ({max})' },
  moved: { one: 'Spustamentu: {label}, pusizzioni {position} di {count}', many: 'Spustamentu: {label}, pusizzioni {position} di {count}', other: 'Spustamentu: {label}, pusizzioni {position} di {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suggirimenti',
  noResults: 'Nuddu risultatu',
  loading: 'Carricamentu…',
  loadError: 'Nun si pòttiru carricari i suggirimenti',
});
