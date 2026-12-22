// Scottish Gaelic text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Cha deach toradh a lorg',
  noData: 'Chan eil roghainn ann',
  loading: 'Ga luchdadh…',
  loadError: 'Dh’fhàillig an t-iarrtas',
  retry: 'Feuch ris a-rithist',
  selectAll: 'Tagh na h-uile',
  deselectAll: 'Dì-thagh na h-uile',
  clear: 'Falamhaich',
  removeValue: (label: string): string => `Thoir air falbh ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'few' ? 'nithean' : 'nì'} taghte`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Gun toradh' : `${count} ${plural === 'two' ? 'thoradh' : plural === 'few' ? 'toraidhean' : 'toradh'}`,
  limitReached: (max: number): string => `Ràinig thu crìoch an taghaidh (${max})`,
  search: 'Lorg',
  close: 'Dùin',
  toggle: 'Seall na roghainnean',
  selectedValues: 'Luachan taghte',
  create: (text: string): string => `Cuir ris “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ga luchdadh…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Chan eil nì ann',
  noResults: 'Cha deach maids a lorg',
  loading: 'Ga luchdadh…',
  loadError: 'Cha deach na nithean a luchdadh',
  retry: 'Feuch ris a-rithist',
  searchLabel: 'Lorg',
  selectAll: 'Tagh na h-uile',
  resultCount: { zero: 'Gun toradh', one: '{count} toradh', two: '{count} thoradh', few: '{count} toraidhean', other: '{count} toradh' },
  selectionLimit: 'Ràinig thu crìoch an taghaidh ({max})',
  moved: 'Chaidh {label} a ghluasad gu ionad {position} à {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Molaidhean',
  noResults: 'Gun toradh',
  loading: 'Ga luchdadh…',
  loadError: 'Cha deach na molaidhean a luchdadh',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Ri fhaighinn',
  targetList: 'Air an taghadh',
  moveToTarget: 'Gluais dhan fheadhainn a chaidh a thaghadh',
  moveToSource: 'Gluais air ais dhan fheadhainn ri fhaighinn',
  remove: 'Thoir air falbh {label}',
  selectAll: 'Tagh na h-uile',
  searchLabel: 'Lorg',
  noData: 'Chan eil nì ann',
  noResults: 'Cha deach maids a lorg',
  previousPage: 'An duilleag roimhe',
  nextPage: 'An ath-dhuilleag',
});
