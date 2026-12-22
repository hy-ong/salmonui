// Lower Sorbian text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Žedne wuslědki namakane',
  noData: 'Žedne nastajenja',
  loading: 'Zacytujo se…',
  loadError: 'Napšašowanje njejo se raźiło',
  retry: 'Hyšći raz wopytaś',
  selectAll: 'Wšykno wubraś',
  deselectAll: 'Wšykno wótwóliś',
  clear: 'Wuprozniś',
  removeValue: (label: string): string => `Wótwónoźeś: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    `${count} ${plural === 'one' ? 'wubrany element' : plural === 'two' ? 'wubranej elementa' : plural === 'few' ? 'wubrane elementy' : 'wubranych elementow'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Žedne wuslědki' : `${count} ${plural === 'one' ? 'wuslědk' : plural === 'two' ? 'wuslědka' : plural === 'few' ? 'wuslědki' : 'wuslědkow'}`,
  limitReached: (max: number): string => `Maksimalna licba wuběrkow jo dostana: ${max}`,
  search: 'Pytaś',
  close: 'Zacyniś',
  toggle: 'Nastajenja pokazaś',
  selectedValues: 'Wubrane gódnoty',
  create: (text: string): string => `„${text}“ pśidaś`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Zacytujo se…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Žedne elementy',
  noResults: 'Žedne wuslědki namakane',
  loading: 'Zacytujo se…',
  loadError: 'Elementy njedaju se zacytaś',
  retry: 'Hyšći raz wopytaś',
  searchLabel: 'Pytaś',
  selectAll: 'Wšykno wubraś',
  resultCount: { zero: 'Žedne wuslědki', one: '{count} wuslědk', two: '{count} wuslědka', few: '{count} wuslědki', other: '{count} wuslědkow' },
  selectionLimit: { one: 'Maksimalna licba wuběrkow jo dostana: {max}', two: 'Maksimalna licba wuběrkow jo dostana: {max}', few: 'Maksimalna licba wuběrkow jo dostana: {max}', other: 'Maksimalna licba wuběrkow jo dostana: {max}' },
  moved: { one: 'Pśesunjone: {label}, pozicija {position} z {count}', two: 'Pśesunjone: {label}, pozicija {position} z {count}', few: 'Pśesunjone: {label}, pozicija {position} z {count}', other: 'Pśesunjone: {label}, pozicija {position} z {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Naraźenja',
  noResults: 'Žedne wuslědki',
  loading: 'Zacytujo se…',
  loadError: 'Naraźenja njedaju se zacytaś',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'K dispoziciji',
  targetList: 'Wubrane',
  moveToTarget: 'K wubranym pśesunuś',
  moveToSource: 'Slědk k dispoziciji pśesunuś',
  remove: 'Wótwónoźeś: {label}',
  selectAll: 'Wšykno wubraś',
  searchLabel: 'Pytaś',
  noData: 'Žedne elementy',
  noResults: 'Žedne wuslědki namakane',
  previousPage: 'Pjerwjejšny bok',
  nextPage: 'Pśiducy bok',
});
