// Oromo (Qubee) text of the @salmonui/dropdowns families. A noun stays the
// same after a number ("bu’aa 5").
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Bu’aan hin argamne',
  noData: 'Filannoon hin jiru',
  loading: 'Fe’amaa jira…',
  loadError: 'Gaaffiin hin milkoofne',
  retry: 'Irra deebi’ii yaali',
  selectAll: 'Hunda filadhu',
  deselectAll: 'Filannoo hunda haqi',
  clear: 'Haqi',
  removeValue: (label: string): string => `Haqi: ${label}`,
  selectedCount: (count: number): string => `Wanta ${count} filatame`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Bu’aan hin jiru' : `Bu’aa ${count}`),
  limitReached: (max: number): string => `Daangaa filannoo ${max} ga’eera`,
  search: 'Barbaadi',
  close: 'Cufi',
  toggle: 'Filannoowwan agarsiisi',
  selectedValues: 'Gatiiwwan filataman',
  create: (text: string): string => `Dabali: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Fe’amaa jira…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Wanti hin jiru',
  noResults: 'Wanti walsimu hin argamne',
  loading: 'Fe’amaa jira…',
  loadError: 'Wantoota fe’uun hin milkoofne',
  retry: 'Irra deebi’ii yaali',
  searchLabel: 'Barbaadi',
  selectAll: 'Hunda filadhu',
  resultCount: { zero: 'Bu’aan hin jiru', one: 'Bu’aa {count}', other: 'Bu’aa {count}' },
  selectionLimit: 'Daangaa filannoo {max} ga’eera',
  moved: '{label}: bakka {count} keessaa {position}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Yaadota',
  noResults: 'Bu’aan hin jiru',
  loading: 'Fe’amaa jira…',
  loadError: 'Yaadota fe’uun hin milkoofne',
});
