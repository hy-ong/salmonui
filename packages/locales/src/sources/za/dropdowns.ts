// Zhuang (Standard Zhuang, Latin orthography) text of the @salmonui/dropdowns
// families. Zhuang nouns do not change with the count.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Ra mbouj raen',
  noData: 'Mbouj miz gij ndaej genj',
  loading: 'Cingq gyahcai…',
  loadError: 'Cingjgouz mbouj baenz',
  retry: 'Caiq sawq',
  selectAll: 'Genj cienzbouh',
  deselectAll: 'Cijsiuh genj cienzbouh',
  clear: 'Cawz seuq',
  removeValue: (label: string): string => `Dawz ok: ${label}`,
  selectedCount: (count: number, _plural: Intl.LDMLPluralRule): string => `Gaenq genj ${count} hangh`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, _plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Mbouj miz gezgoj' : `${count} aen gezgoj`),
  limitReached: (max: number): string => `Ceiq lai ndaej genj ${max} hangh`,
  search: 'Ra',
  close: 'Haep',
  toggle: 'Yienh gij ndaej genj',
  selectedValues: 'Gij gaenq genj',
  create: (text: string): string => `Gya “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Cingq gyahcai…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Mbouj miz hangh',
  noResults: 'Ra mbouj raen',
  loading: 'Cingq gyahcai…',
  loadError: 'Gij hangh gyahcai mbouj baenz',
  retry: 'Caiq sawq',
  searchLabel: 'Ra',
  selectAll: 'Genj cienzbouh',
  resultCount: { zero: 'Mbouj miz gezgoj', other: '{count} aen gezgoj' },
  selectionLimit: { other: 'Ceiq lai ndaej genj {max} hangh' },
  moved: { other: '{label} senj daengz dieg daih {position}, gungh {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Gyenyi',
  noResults: 'Mbouj miz gezgoj',
  loading: 'Cingq gyahcai…',
  loadError: 'Gyenyi gyahcai mbouj baenz',
});
