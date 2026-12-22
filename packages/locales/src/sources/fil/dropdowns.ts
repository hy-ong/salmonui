// Filipino text of the @salmonui/dropdowns families.
// `one` covers most numbers (0, 1, 2, 3, 5, 7, ...); the others take the linker "na".

import type { LocalePack } from '../../locale-pack.js';

/** "3 item", but "4 na item". */
const counted = (count: number, plural: Intl.LDMLPluralRule, noun: string): string => `${count} ${plural === 'one' ? '' : 'na '}${noun}`;

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Walang nakitang resulta',
  noData: 'Walang opsyon',
  loading: 'Naglo-load…',
  loadError: 'Hindi nagtagumpay ang kahilingan',
  retry: 'Subukang muli',
  selectAll: 'Piliin lahat',
  deselectAll: 'Alisin sa pagkakapili ang lahat',
  clear: 'I-clear',
  removeValue: (label: string): string => `Alisin ang ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${counted(count, plural, 'item')} ang napili`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Walang resulta' : counted(count, plural, 'resulta')),
  limitReached: (max: number): string => `Naabot na ang limitasyon sa pagpili na ${max}`,
  search: 'Maghanap',
  close: 'Isara',
  toggle: 'Ipakita ang mga opsyon',
  selectedValues: 'Mga napiling value',
  create: (text: string): string => `Idagdag ang “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Naglo-load…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Walang item',
  noResults: 'Walang nakitang tugma',
  loading: 'Naglo-load…',
  loadError: 'Hindi na-load ang mga item',
  retry: 'Subukang muli',
  searchLabel: 'Maghanap',
  selectAll: 'Piliin lahat',
  resultCount: { zero: 'Walang resulta', one: '{count} resulta', other: '{count} na resulta' },
  selectionLimit: 'Naabot na ang limitasyon sa pagpili na {max}',
  moved: 'Inilipat ang {label} sa posisyon {position} sa {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Mga suhestyon',
  noResults: 'Walang resulta',
  loading: 'Naglo-load…',
  loadError: 'Hindi ma-load ang mga suhestyon',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Mga available',
  targetList: 'Mga napili',
  moveToTarget: 'Ilipat sa napili',
  moveToSource: 'Ibalik sa available',
  remove: 'Alisin ang {label}',
  selectAll: 'Piliin lahat',
  searchLabel: 'Maghanap',
  noData: 'Walang item',
  noResults: 'Walang nakitang tugma',
  previousPage: 'Nakaraang page',
  nextPage: 'Susunod na page',
});
