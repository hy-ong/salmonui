// N'Ko (Manding) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ߞߟߐߟߐ ߛߌ ߡߊ ߛߙߐ',
  noData: 'ߛߎߜߊ߲ߘߟߌ ߛߌ ߕߍ',
  loading: 'ߘߏߣߌߕߐ…',
  loadError: 'ߢߣߌߣߌ ߡߊ ߢߍ',
  retry: 'ߞߙߐߓߐ ߕߎߜߎ߲',
  selectAll: 'ߓߍ߯ ߛߎߜߊ߲ߘߌ',
  deselectAll: 'ߛߎߜߊ߲ߘߟߌ ߓߍ߯ ߓߐ',
  clear: 'ߛߊߣߌߦߊ',
  removeValue: (label: string): string => `ߓߐ: ${label}`,
  selectedCount: (count: number, _plural: Intl.LDMLPluralRule): string => `ߛߎߜߊ߲ߘߌߟߋ߲ ߟߎ: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, _plural: Intl.LDMLPluralRule): string => (count === 0 ? 'ߞߟߐߟߐ ߛߌ ߕߍ' : `ߞߟߐߟߐ ߟߎ: ${count}`),
  limitReached: (max: number): string => `ߛߎߜߊ߲ߘߟߌ ߘߊ߲ ߛߋߙߊ: ${max}`,
  search: 'ߢߣߌ',
  close: 'ߘߊߕߜߎ',
  toggle: 'ߛߎߜߊ߲ߘߟߌ ߟߎ ߦߌߙߊ',
  selectedValues: 'ߤߊߞߍ ߛߎߜߊ߲ߘߌߟߋ߲ ߟߎ',
  create: (text: string): string => `ߝߙߊ: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ߘߏߣߌߕߐ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ߝߍ߲ ߛߌ ߕߍ',
  noResults: 'ߓߍ߲ߣߋ߲ ߛߌ ߡߊ ߛߙߐ',
  loading: 'ߘߏߣߌߕߐ…',
  loadError: 'ߝߍ߲ ߟߎ ߘߏߣߌ ߡߊ ߢߍ',
  retry: 'ߞߙߐߓߐ ߕߎߜߎ߲',
  searchLabel: 'ߢߣߌ',
  selectAll: 'ߓߍ߯ ߛߎߜߊ߲ߘߌ',
  resultCount: 'ߞߟߐߟߐ ߟߎ: {count}',
  selectionLimit: 'ߛߎߜߊ߲ߘߟߌ ߘߊ߲ ߛߋߙߊ: {max}',
  moved: 'ߊ߬ ߟߊߕߊ߯ߙߊ: {label}߸ ߦߙߐ {position} ߞߊ ߓߐ {count} ߟߊ',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ߟߊ߯ߘߟߌ ߟߎ',
  noResults: 'ߞߟߐߟߐ ߛߌ ߕߍ',
  loading: 'ߘߏߣߌߕߐ…',
  loadError: 'ߟߊ߯ߘߟߌ ߟߎ ߘߏߣߌ ߡߊ ߢߍ',
});
