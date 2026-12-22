// sv text of the @salmonui/dropdowns families (see ../sv.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Inga resultat hittades',
  noData: 'Inga alternativ',
  loading: 'Läser in…',
  loadError: 'Begäran misslyckades',
  retry: 'Försök igen',
  selectAll: 'Markera alla',
  deselectAll: 'Avmarkera alla',
  clear: 'Rensa',
  removeValue: (label: string): string => `Ta bort ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} objekt ${plural === 'one' ? 'markerat' : 'markerade'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Inga resultat' : `${count} resultat`),
  limitReached: (max: number): string => `Gränsen för antal val har nåtts: ${max}`,
  search: 'Sök',
  close: 'Stäng',
  toggle: 'Visa alternativ',
  selectedValues: 'Valda värden',
  create: (text: string): string => `Lägg till ”${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Läser in…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Inga objekt',
  noResults: 'Inga matchningar hittades',
  loading: 'Läser in…',
  loadError: 'Det gick inte att läsa in objekten',
  retry: 'Försök igen',
  searchLabel: 'Sök',
  selectAll: 'Markera alla',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Inga resultat', one: '{count} resultat', other: '{count} resultat' }),
  selectionLimit: 'Gränsen för antal val har nåtts: {max}',
  moved: '{label}: ny position {position} av {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Förslag',
  noResults: 'Inga resultat',
  loading: 'Läser in…',
  loadError: 'Det gick inte att läsa in förslagen',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Tillgängliga',
  targetList: 'Valda',
  moveToTarget: 'Flytta till valda',
  moveToSource: 'Flytta till tillgängliga',
  remove: 'Ta bort {label}',
  selectAll: 'Markera alla',
  searchLabel: 'Sök',
  noData: 'Inga objekt',
  noResults: 'Inga matchningar hittades',
  previousPage: 'Föregående sida',
  nextPage: 'Nästa sida',
});
