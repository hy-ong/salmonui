// Konkani (Latin, Romi Konknni) text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Porinnam mellunk nant',
  noData: 'Poryay nant',
  loading: 'Load zata…',
  loadError: 'Vinonti puray zaunk na',
  retry: 'Porot yotn korat',
  selectAll: 'Soglle vinchat',
  deselectAll: 'Sogli vinchnni kaddat',
  clear: 'Pusat',
  removeValue: (label: string): string => `Kaddat: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `${count} ghottok vinchlo` : `${count} ghottok vinchleat`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Porinnam nant' : `${count} porinnam`),
  limitReached: (max: number): string => `Vinchnnechi mitti (${max}) puray zali`,
  search: 'Sodat',
  close: 'Bond korat',
  toggle: 'Poryay dakhoyat',
  selectedValues: 'Vinchlelim molam',
  create: (text: string): string => `“${text}” zoddat`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Load zata…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ghottok nant',
  noResults: 'Jullpi ghottok mellunk nant',
  loading: 'Load zata…',
  loadError: 'Ghottok load zaunk nant',
  retry: 'Porot yotn korat',
  searchLabel: 'Sodat',
  selectAll: 'Soglle vinchat',
  resultCount: { zero: 'Porinnam nant', one: '{count} porinnam', other: '{count} porinnam' },
  selectionLimit: 'Vinchnnechi mitti ({max}) puray zali',
  moved: '{label}: novi suvat {position}, vott {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suchovnneo',
  noResults: 'Porinnam nant',
  loading: 'Load zata…',
  loadError: 'Suchovnneo load zaunk nant',
});
