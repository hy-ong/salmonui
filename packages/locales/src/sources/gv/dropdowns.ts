// Manx (Gaelg) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Cha nel veg feddynit',
  noData: 'Gyn reihyn',
  loading: 'Laadey…',
  loadError: 'Cha daink lesh yn aghin',
  retry: 'Prow reesht',
  selectAll: 'Reih ooilley',
  deselectAll: 'Neu-reih ooilley',
  clear: 'Glenney',
  removeValue: (label: string): string => `Goaill ersooyl: ${label}`,
  selectedCount: (count: number, _plural: Intl.LDMLPluralRule): string => `Reiht: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, _plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Gyn eiyrtyssyn' : `Eiyrtyssyn: ${count}`),
  limitReached: (max: number): string => `Roshtyn y chagliagh reihys: ${max}`,
  search: 'Shirrey',
  close: 'Dooney',
  toggle: 'Soilshaghey reihyn',
  selectedValues: 'Feeuidyn reiht',
  create: (text: string): string => `Cur rish “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Laadey…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Gyn reddyn',
  noResults: 'Cha nel veg cosoylagh feddynit',
  loading: 'Laadey…',
  loadError: 'Cha dod ny reddyn ve laadit',
  retry: 'Prow reesht',
  searchLabel: 'Shirrey',
  selectAll: 'Reih ooilley',
  resultCount: { zero: 'Gyn eiyrtyssyn', one: 'Eiyrtyssyn: {count}', two: 'Eiyrtyssyn: {count}', few: 'Eiyrtyssyn: {count}', other: 'Eiyrtyssyn: {count}' },
  selectionLimit: 'Roshtyn y chagliagh reihys: {max}',
  moved: '{label} gleashit gys ynnyd {position} jeh {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Coyrleyn',
  noResults: 'Gyn eiyrtyssyn',
  loading: 'Laadey…',
  loadError: 'Cha dod coyrleyn ve laadit',
});
