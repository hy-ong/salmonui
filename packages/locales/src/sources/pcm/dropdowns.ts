// Nigerian Pidgin text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'We no see any result',
  noData: 'No option dey',
  loading: 'E dey load…',
  loadError: 'Di request no work',
  retry: 'Try am again',
  selectAll: 'Choose all of dem',
  deselectAll: 'No choose any of dem',
  clear: 'Clear am',
  removeValue: (label: string): string => `Comot ${label}`,
  selectedCount: (count: number): string => `You don choose ${count} item`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'No result dey' : `${count} result dey`),
  limitReached: (max: number): string => `You no fit choose pass ${max}`,
  search: 'Find am',
  close: 'Close am',
  toggle: 'Show di options',
  selectedValues: 'Wetin you don choose',
  create: (text: string): string => `Add “${text}” join`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'E dey load…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'No item dey',
  noResults: 'We no see anytin wey match',
  loading: 'E dey load…',
  loadError: 'Di items no fit load',
  retry: 'Try am again',
  searchLabel: 'Find am',
  selectAll: 'Choose all of dem',
  resultCount: { zero: 'No result dey', one: '{count} result dey', other: '{count} result dey' },
  selectionLimit: 'You no fit choose pass {max}',
  moved: '{label} don move go number {position} out of {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Wetin you fit choose',
  noResults: 'No result dey',
  loading: 'E dey load…',
  loadError: 'Wetin you fit choose no fit load',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Wetin dey',
  targetList: 'Wetin you choose',
  moveToTarget: 'Move am go wetin you choose',
  moveToSource: 'Move am go back wetin dey',
  remove: 'Comot {label}',
  selectAll: 'Choose all of dem',
  searchLabel: 'Find am',
  noData: 'No item dey',
  noResults: 'We no see anytin wey match',
  previousPage: 'Di page before',
  nextPage: 'Di next page',
});
