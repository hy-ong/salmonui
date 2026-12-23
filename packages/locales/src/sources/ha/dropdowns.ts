// Hausa text of the @salmonui/dropdowns families. Numbers follow the noun.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Ba a sami sakamako ba',
  noData: 'Babu zaɓuɓɓuka',
  loading: 'Ana lodawa…',
  loadError: 'Buƙatar ba ta yi nasara ba',
  retry: 'Sake gwadawa',
  selectAll: 'Zaɓi duka',
  deselectAll: 'Soke zaɓin duka',
  clear: 'Share',
  removeValue: (label: string): string => `Cire ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `An zaɓi ${plural === 'one' ? 'abu' : 'abubuwa'} ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Babu sakamako' : `Sakamako ${count}`),
  limitReached: (max: number): string => `An kai iyakar zaɓi (${max})`,
  search: 'Bincika',
  close: 'Rufe',
  toggle: 'Nuna zaɓuɓɓuka',
  selectedValues: 'Ƙimomin da aka zaɓa',
  create: (text: string): string => `Ƙara “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ana lodawa…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Babu komai a nan',
  noResults: 'Ba a sami abin da ya dace ba',
  loading: 'Ana lodawa…',
  loadError: 'An kasa loda abubuwan',
  retry: 'Sake gwadawa',
  searchLabel: 'Bincika',
  selectAll: 'Zaɓi duka',
  resultCount: { zero: 'Babu sakamako', one: 'Sakamako {count}', other: 'Sakamako {count}' },
  selectionLimit: 'An kai iyakar zaɓi ({max})',
  moved: 'An matsar da {label} zuwa wuri na {position} cikin {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Shawarwari',
  noResults: 'Babu sakamako',
  loading: 'Ana lodawa…',
  loadError: 'An kasa loda shawarwari',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Waɗanda ake da su',
  targetList: 'Waɗanda aka zaɓa',
  moveToTarget: 'Matsar zuwa waɗanda aka zaɓa',
  moveToSource: 'Mayar zuwa waɗanda ake da su',
  remove: 'Cire {label}',
  selectAll: 'Zaɓi duka',
  searchLabel: 'Bincika',
  noData: 'Babu komai a nan',
  noResults: 'Ba a sami abin da ya dace ba',
  previousPage: 'Shafin baya',
  nextPage: 'Shafi na gaba',
});
