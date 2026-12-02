// Makhuwa text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Khivo etthu ephwanyiwe',
  noData: 'Khivo ithanlo',
  loading: 'Okarekari…',
  loadError: 'Erru mu okarekari',
  retry: 'Oweherera tho',
  selectAll: 'Othanla sotheene',
  deselectAll: 'Ohiya othanla sotheene',
  clear: 'Otteeliha',
  removeValue: (label: string): string => `Okumiha ${label}`,
  selectedCount: (count: number): string => `Sothanliwe: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Khivo etthu ephwanyiwe' : `Sophwanyiwe: ${count}`),
  limitReached: (max: number): string => `Mpaka wa othanla: ${max}`,
  search: 'Ophavela',
  close: 'Otthuka',
  toggle: 'Wooniherya ithanlo',
  selectedValues: 'Ivalori sothanliwe',
  create: (text: string): string => `Ohela “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Okarekari…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Khivo itthu',
  noResults: 'Khivo etthu ephwanyiwe',
  loading: 'Okarekari…',
  loadError: 'Erru mu okarekari itthu',
  retry: 'Oweherera tho',
  searchLabel: 'Ophavela',
  selectAll: 'Othanla sotheene',
  resultCount: { zero: 'Khivo etthu ephwanyiwe', other: 'Sophwanyiwe: {count}' },
  selectionLimit: { other: 'Mpaka wa othanla: {max}' },
  moved: { other: '{label}: nipuro {position} mwa {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Miruku',
  noResults: 'Khivo etthu ephwanyiwe',
  loading: 'Okarekari…',
  loadError: 'Erru mu okarekari miruku',
});
