// Greenlandic (Kalaallisut) text of the @salmonui/dropdowns families. Counts
// follow the noun ("inernerit 5"), so no suffix follows a number.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nassaartoqanngilaq',
  noData: 'Toqqagassaqanngilaq',
  loading: 'Aaneqarpoq…',
  loadError: 'Aaneqarsinnaanngilaq',
  retry: 'Misileqqiguk',
  selectAll: 'Tamaasa toqqakkit',
  deselectAll: 'Toqqakkat tamaasa peekkit',
  clear: 'Asaguk',
  removeValue: (label: string): string => `Peeruk: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `Toqqagaq ${count}` : `Toqqakkat ${count}`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Inerneqanngilaq' : plural === 'one' ? `Inerneq ${count}` : `Inernerit ${count}`),
  limitReached: (max: number): string => `Annerpaamik toqqagassat: ${max}`,
  search: 'Ujarlerit',
  close: 'Matuguk',
  toggle: 'Toqqagassat takutikkit',
  selectedValues: 'Toqqakkat',
  create: (text: string): string => `Ilanngutiguk: »${text}«`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Aaneqarpoq…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Imaqanngilaq',
  noResults: 'Nassaartoqanngilaq',
  loading: 'Aaneqarpoq…',
  loadError: 'Aaneqarsinnaanngillat',
  retry: 'Misileqqiguk',
  searchLabel: 'Ujarlerit',
  selectAll: 'Tamaasa toqqakkit',
  resultCount: { one: 'Inerneq {count}', other: 'Inernerit {count}' },
  selectionLimit: { one: 'Annerpaamik toqqagassat: {max}', other: 'Annerpaamik toqqagassat: {max}' },
  moved: { one: '{label} nuunneqarpoq, inissisimaffik {position} / {count}', other: '{label} nuunneqarpoq, inissisimaffik {position} / {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Siunnersuutit',
  noResults: 'Inerneqanngilaq',
  loading: 'Aaneqarpoq…',
  loadError: 'Siunnersuutit aaneqarsinnaanngillat',
});
