// Tswana text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Ga go a bonwa dipoelo',
  noData: 'Ga go na ditlhopho',
  loading: 'Go a laisiwa…',
  loadError: 'Kopo e paletswe',
  retry: 'Leka gape',
  selectAll: 'Tlhopha tsotlhe',
  deselectAll: 'Tlosa ditlhopho tsotlhe',
  clear: 'Phepafatsa',
  removeValue: (label: string): string => `Tlosa ${label}`,
  selectedCount: (count: number): string => `Tse di tlhophilweng: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Ga go na dipoelo' : plural === 'one' ? `Poelo e le ${count}` : `Dipoelo di le ${count}`,
  limitReached: (max: number): string => `Selekanyo sa go tlhopha se fitlheletswe: ${max}`,
  search: 'Batla',
  close: 'Tswala',
  toggle: 'Bontsha ditlhopho',
  selectedValues: 'Boleng jo bo tlhophilweng',
  create: (text: string): string => `Oketsa “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Go a laisiwa…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ga go na dilo',
  noResults: 'Ga go na dilo tse di tsamaisanang',
  loading: 'Go a laisiwa…',
  loadError: 'Go laisa dilo go paletswe',
  retry: 'Leka gape',
  searchLabel: 'Batla',
  selectAll: 'Tlhopha tsotlhe',
  resultCount: { zero: 'Ga go na dipoelo', one: 'Poelo e le 1', other: 'Dipoelo di le {count}' },
  selectionLimit: { one: 'Selekanyo sa go tlhopha se fitlheletswe: {max}', other: 'Selekanyo sa go tlhopha se fitlheletswe: {max}' },
  moved: { one: '{label}: lefelo la {position} mo go {count}', other: '{label}: lefelo la {position} mo go {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Ditshitshinyo',
  noResults: 'Ga go na dipoelo',
  loading: 'Go a laisiwa…',
  loadError: 'Go laisa ditshitshinyo go paletswe',
});
