// Māori text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Kāore he hua i kitea',
  noData: 'Kāore he kōwhiringa',
  loading: 'E uta ana…',
  loadError: 'I rahua te tono',
  retry: 'Whakamātau anō',
  selectAll: 'Tīpakohia katoatia',
  deselectAll: 'Wetekia te tīpako katoa',
  clear: 'Ūkuia',
  removeValue: (label: string): string => `Tangohia: ${label}`,
  selectedCount: (count: number): string => `Kua tīpakohia: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Kāore he hua' : `${count} hua`),
  limitReached: (max: number): string => `Kua tae ki te tepe tīpako (${max})`,
  search: 'Rapu',
  close: 'Katia',
  toggle: 'Whakaaturia ngā kōwhiringa',
  selectedValues: 'Ngā uara kua tīpakohia',
  create: (text: string): string => `Tāpiritia “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'E uta ana…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Kāore he tūemi',
  noResults: 'Kāore he ōritenga i kitea',
  loading: 'E uta ana…',
  loadError: 'Kāore i taea te uta i ngā tūemi',
  retry: 'Whakamātau anō',
  searchLabel: 'Rapu',
  selectAll: 'Tīpakohia katoatia',
  resultCount: { zero: 'Kāore he hua', other: '{count} hua' },
  selectionLimit: { other: 'Kua tae ki te tepe tīpako ({max})' },
  moved: { other: 'Kua nekehia: {label}, tūnga {position} o {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Ngā marohi',
  noResults: 'Kāore he hua',
  loading: 'E uta ana…',
  loadError: 'Kāore i taea te uta i ngā marohi',
});
