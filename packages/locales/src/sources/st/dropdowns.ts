// Southern Sotho (South African orthography) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Ha ho diphetho tse fumanweng',
  noData: 'Ha ho dikgetho',
  loading: 'E ntse e lata…',
  loadError: 'Kopo e hlolehile',
  retry: 'Leka hape',
  selectAll: 'Kgetha tsohle',
  deselectAll: 'Tlosa kgetho ho tsohle',
  clear: 'Hlwekisa',
  removeValue: (label: string): string => `Tlosa ${label}`,
  selectedCount: (count: number): string => `Tse kgethilweng: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Ha ho diphetho' : plural === 'one' ? `Sephetho se le ${count}` : `Diphetho tse ${count}`,
  limitReached: (max: number): string => `Moedi wa kgetho o fihlilwe: ${max}`,
  search: 'Batla',
  close: 'Kwala',
  toggle: 'Bontsha dikgetho',
  selectedValues: 'Boleng bo kgethilweng',
  create: (text: string): string => `Eketsa “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'E ntse e lata…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ha ho dintho',
  noResults: 'Ha ho dintho tse tsamaellanang',
  loading: 'E ntse e lata…',
  loadError: 'Ho lata dintho ho hlolehile',
  retry: 'Leka hape',
  searchLabel: 'Batla',
  selectAll: 'Kgetha tsohle',
  resultCount: { zero: 'Ha ho diphetho', one: 'Sephetho se le 1', other: 'Diphetho tse {count}' },
  selectionLimit: { one: 'Moedi wa kgetho o fihlilwe: {max}', other: 'Moedi wa kgetho o fihlilwe: {max}' },
  moved: { one: '{label}: boemo ba {position} ho {count}', other: '{label}: boemo ba {position} ho {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Ditlhahiso',
  noResults: 'Ha ho diphetho',
  loading: 'E ntse e lata…',
  loadError: 'Ho lata ditlhahiso ho hlolehile',
});
