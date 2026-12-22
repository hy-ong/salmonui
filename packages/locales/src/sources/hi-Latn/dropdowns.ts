// Hindi (Latin script) text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Koi result nahin mila',
  noData: 'Koi option nahin',
  loading: 'Load ho raha hai…',
  loadError: 'Request fail ho gayi',
  retry: 'Phir se koshish karein',
  selectAll: 'Sabhi chunein',
  deselectAll: 'Sabhi ka selection hataayein',
  clear: 'Clear karein',
  removeValue: (label: string): string => `Hataayein: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'item chuna gaya' : 'items chune gaye'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Koi result nahin' : `${count} ${plural === 'one' ? 'result mila' : 'results mile'}`),
  limitReached: (max: number): string => `Selection ki limit (${max}) poori ho gayi`,
  search: 'Khojein',
  close: 'Band karein',
  toggle: 'Options dikhaayein',
  selectedValues: 'Chuni gayi values',
  create: (text: string): string => `“${text}” jodein`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Load ho raha hai…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Koi item nahin',
  noResults: 'Koi match nahin mila',
  loading: 'Load ho raha hai…',
  loadError: 'Items load nahin ho paaye',
  retry: 'Phir se koshish karein',
  searchLabel: 'Khojein',
  selectAll: 'Sabhi chunein',
  resultCount: { zero: 'Koi result nahin', one: '{count} result mila', other: '{count} results mile' },
  selectionLimit: 'Selection ki limit ({max}) poori ho gayi',
  moved: 'Jagah badli gayi: {label}, {count} mein se position {position}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Sujhaav',
  noResults: 'Koi result nahin',
  loading: 'Load ho raha hai…',
  loadError: 'Sujhaav load nahin ho paaye',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Uplabdh',
  targetList: 'Chune gaye',
  moveToTarget: 'Chune gaye mein le jaayein',
  moveToSource: 'Uplabdh mein wapas le jaayein',
  remove: 'Hataayein: {label}',
  selectAll: 'Sabhi chunein',
  searchLabel: 'Khojein',
  noData: 'Koi item nahin',
  noResults: 'Koi match nahin mila',
  previousPage: 'Pichhla page',
  nextPage: 'Agla page',
});
