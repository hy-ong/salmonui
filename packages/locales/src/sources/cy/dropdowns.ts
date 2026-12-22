// Welsh text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Heb ganfod canlyniadau',
  noData: 'Dim dewisiadau',
  loading: 'Yn llwytho…',
  loadError: 'Methodd y cais',
  retry: 'Ceisio eto',
  selectAll: 'Dewis y cyfan',
  deselectAll: 'Dad-ddewis y cyfan',
  clear: 'Clirio',
  removeValue: (label: string): string => `Tynnu ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} eitem ${plural === 'one' ? 'wedi’i dewis' : 'wedi’u dewis'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Dim canlyniadau' : `${count} ${plural === 'two' ? 'ganlyniad' : plural === 'few' || plural === 'many' ? 'chanlyniad' : 'canlyniad'}`,
  limitReached: (max: number): string => `Wedi cyrraedd y terfyn dewis (${max})`,
  search: 'Chwilio',
  close: 'Cau',
  toggle: 'Dangos y dewisiadau',
  selectedValues: 'Gwerthoedd a ddewiswyd',
  create: (text: string): string => `Ychwanegu ‘${text}’`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Yn llwytho…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Dim eitemau',
  noResults: 'Heb ganfod dim sy’n cyfateb',
  loading: 'Yn llwytho…',
  loadError: 'Doedd dim modd llwytho’r eitemau',
  retry: 'Ceisio eto',
  searchLabel: 'Chwilio',
  selectAll: 'Dewis y cyfan',
  resultCount: { zero: 'Dim canlyniadau', one: '{count} canlyniad', two: '{count} ganlyniad', few: '{count} chanlyniad', many: '{count} chanlyniad', other: '{count} canlyniad' },
  selectionLimit: 'Wedi cyrraedd y terfyn dewis ({max})',
  moved: '{label}: safle newydd {position} o {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Awgrymiadau',
  noResults: 'Dim canlyniadau',
  loading: 'Yn llwytho…',
  loadError: 'Doedd dim modd llwytho’r awgrymiadau',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Ar gael',
  targetList: 'Wedi’u dewis',
  moveToTarget: 'Symud i’r rhai a ddewiswyd',
  moveToSource: 'Symud yn ôl i’r rhai sydd ar gael',
  remove: 'Tynnu {label}',
  selectAll: 'Dewis y cyfan',
  searchLabel: 'Chwilio',
  noData: 'Dim eitemau',
  noResults: 'Heb ganfod dim sy’n cyfateb',
  previousPage: 'Y dudalen flaenorol',
  nextPage: 'Y dudalen nesaf',
});
