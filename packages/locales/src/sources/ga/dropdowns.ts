// Irish text of the @salmonui/dropdowns families.
// The first letter of a noun changes after most numbers.

import type { LocalePack } from '../../locale-pack.js';

/** The noun for a number: 1, 2, 3 to 6, 7 to 10, any other. */
type Forms = Readonly<Record<'one' | 'two' | 'few' | 'many' | 'other', string>>;
const ITEMS: Forms = { one: 'mhír', two: 'mhír', few: 'mhír', many: 'mír', other: 'mír' };
const RESULTS: Forms = { one: 'toradh', two: 'thoradh', few: 'thoradh', many: 'dtoradh', other: 'toradh' };

const counted = (count: number, plural: Intl.LDMLPluralRule, forms: Forms): string => `${count} ${forms[plural === 'zero' ? 'other' : plural]}`;

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Níor aimsíodh aon toradh',
  noData: 'Níl aon rogha ann',
  loading: 'Á lódáil…',
  loadError: 'Theip ar an iarratas',
  retry: 'Bain triail eile as',
  selectAll: 'Roghnaigh gach rud',
  deselectAll: 'Díroghnaigh gach rud',
  clear: 'Glan',
  removeValue: (label: string): string => `Bain ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${counted(count, plural, ITEMS)} roghnaithe`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Níl aon toradh ann' : counted(count, plural, RESULTS)),
  limitReached: (max: number): string => `Uasteorainn na roghanna sroichte: ${max}`,
  search: 'Cuardaigh',
  close: 'Dún',
  toggle: 'Taispeáin na roghanna',
  selectedValues: 'Luachanna roghnaithe',
  create: (text: string): string => `Cuir “${text}” leis`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Á lódáil…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Níl aon mhír ann',
  noResults: 'Níor aimsíodh aon rud a mheaitseálann',
  loading: 'Á lódáil…',
  loadError: 'Níorbh fhéidir na míreanna a lódáil',
  retry: 'Bain triail eile as',
  searchLabel: 'Cuardaigh',
  selectAll: 'Roghnaigh gach rud',
  resultCount: { zero: 'Níl aon toradh ann', one: '{count} toradh', two: '{count} thoradh', few: '{count} thoradh', many: '{count} dtoradh', other: '{count} toradh' },
  selectionLimit: 'Uasteorainn na roghanna sroichte: {max}',
  moved: 'Bogadh {label} go dtí ionad {position} as {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Moltaí',
  noResults: 'Níl aon toradh ann',
  loading: 'Á lódáil…',
  loadError: 'Níorbh fhéidir na moltaí a lódáil',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Ar fáil',
  targetList: 'Roghnaithe',
  moveToTarget: 'Bog chuig na cinn roghnaithe',
  moveToSource: 'Bog ar ais chuig na cinn atá ar fáil',
  remove: 'Bain {label}',
  selectAll: 'Roghnaigh gach rud',
  searchLabel: 'Cuardaigh',
  noData: 'Níl aon mhír ann',
  noResults: 'Níor aimsíodh aon rud a mheaitseálann',
  previousPage: 'An leathanach roimhe seo',
  nextPage: 'An chéad leathanach eile',
});
