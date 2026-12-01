// Wolof text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Gisuñu benn njureef',
  noData: 'Amul benn tànneef',
  loading: 'Mu ngi yebu…',
  loadError: 'Laaj bi antuwul',
  retry: 'Jéemaat',
  selectAll: 'Tànn lépp',
  deselectAll: 'Bàyyi tànn yépp',
  clear: 'Setal',
  removeValue: (label: string): string => `Dindi: ${label}`,
  selectedCount: (count: number): string => `Yu ñu tànn: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Amul benn njureef' : `${count} njureef`),
  limitReached: (max: number): string => `Àgg nga ci kemu tànn bi: ${max}`,
  search: 'Seet',
  close: 'Tëj',
  toggle: 'Wone tànneef yi',
  selectedValues: 'Tolluwaay yu ñu tànn',
  create: (text: string): string => `Yokk “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Mu ngi yebu…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Amul benn lëf',
  noResults: 'Gisuñu lu ko tollu',
  loading: 'Mu ngi yebu…',
  loadError: 'Mënuñu a yeb lëf yi',
  retry: 'Jéemaat',
  searchLabel: 'Seet',
  selectAll: 'Tànn lépp',
  resultCount: { zero: 'Amul benn njureef', other: '{count} njureef' },
  selectionLimit: 'Àgg nga ci kemu tànn bi: {max}',
  moved: 'Toxal nañu {label} ci barab {position} ci {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Digle yi',
  noResults: 'Amul benn njureef',
  loading: 'Mu ngi yebu…',
  loadError: 'Mënuñu a yeb digle yi',
});
