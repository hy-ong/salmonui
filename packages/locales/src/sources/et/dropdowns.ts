// Estonian text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Tulemusi ei leitud',
  noData: 'Valikuid pole',
  loading: 'Laadimine…',
  loadError: 'Päring nurjus',
  retry: 'Proovi uuesti',
  selectAll: 'Vali kõik',
  deselectAll: 'Tühista kõigi valik',
  clear: 'Tühjenda',
  removeValue: (label: string): string => `Eemalda: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `Valitud ${count} ${plural === 'one' ? 'üksus' : 'üksust'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Tulemusi pole' : `${count} ${plural === 'one' ? 'tulemus' : 'tulemust'}`),
  limitReached: (max: number): string => `Valikute piirarv on täis: ${max}`,
  search: 'Otsi',
  close: 'Sule',
  toggle: 'Kuva valikud',
  selectedValues: 'Valitud väärtused',
  create: (text: string): string => `Lisa „${text}“`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Laadimine…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Üksusi pole',
  noResults: 'Vasteid ei leitud',
  loading: 'Laadimine…',
  loadError: 'Üksuste laadimine nurjus',
  retry: 'Proovi uuesti',
  searchLabel: 'Otsi',
  selectAll: 'Vali kõik',
  resultCount: { zero: 'Tulemusi pole', one: '1 tulemus', other: '{count} tulemust' },
  selectionLimit: 'Valikute piirarv on täis: {max}',
  moved: 'Teisaldatud: {label}, koht {position}/{count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Soovitused',
  noResults: 'Tulemusi pole',
  loading: 'Laadimine…',
  loadError: 'Soovitusi ei saanud laadida',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Saadaval',
  targetList: 'Valitud',
  moveToTarget: 'Teisalda valitute hulka',
  moveToSource: 'Teisalda tagasi saadavalolevate hulka',
  remove: 'Eemalda: {label}',
  selectAll: 'Vali kõik',
  searchLabel: 'Otsi',
  noData: 'Üksusi pole',
  noResults: 'Vasteid ei leitud',
  previousPage: 'Eelmine leht',
  nextPage: 'Järgmine leht',
});
