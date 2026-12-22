// Igbo text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'A hụghị ihe ọ bụla',
  noData: 'E nweghị nhọrọ',
  loading: 'Na-ebunye…',
  loadError: 'Arịrịọ ahụ dara',
  retry: 'Nwaa ọzọ',
  selectAll: 'Họrọ ha niile',
  deselectAll: 'Wepụ nhọrọ niile',
  clear: 'Kpochapụ',
  removeValue: (label: string): string => `Wepụ ${label}`,
  selectedCount: (count: number): string => `A họrọla ihe ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'E nweghị nsonaazụ' : `Nsonaazụ ${count}`),
  limitReached: (max: number): string => `I ruola n’oke nhọrọ, nke bụ ${max}`,
  search: 'Chọọ',
  close: 'Mechie',
  toggle: 'Gosi nhọrọ',
  selectedValues: 'Uru ndị a họọrọ',
  create: (text: string): string => `Tinye “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Na-ebunye…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'E nweghị ihe ọ bụla',
  noResults: 'A hụghị nke dabara',
  loading: 'Na-ebunye…',
  loadError: 'E nweghị ike ibunye ihe ndị a',
  retry: 'Nwaa ọzọ',
  searchLabel: 'Chọọ',
  selectAll: 'Họrọ ha niile',
  resultCount: { zero: 'E nweghị nsonaazụ', other: 'Nsonaazụ {count}' },
  selectionLimit: 'I ruola n’oke nhọrọ, nke bụ {max}',
  moved: 'E bugharịala {label} n’ebe nke {position} n’ime {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Aro',
  noResults: 'E nweghị nsonaazụ',
  loading: 'Na-ebunye…',
  loadError: 'E nweghị ike ibunye aro',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Ndị dịnụ',
  targetList: 'Ndị a họọrọ',
  moveToTarget: 'Bugharịa gaa na ndị a họọrọ',
  moveToSource: 'Bughachi na ndị dịnụ',
  remove: 'Wepụ {label}',
  selectAll: 'Họrọ ha niile',
  searchLabel: 'Chọọ',
  noData: 'E nweghị ihe ọ bụla',
  noResults: 'A hụghị nke dabara',
  previousPage: 'Peeji bu ụzọ',
  nextPage: 'Peeji na-eso',
});
