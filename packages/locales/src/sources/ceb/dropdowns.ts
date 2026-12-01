// Cebuano text of the @salmonui/dropdowns families. Nouns do not change with
// the number ("5 ka resulta").
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Walay resulta nga nakit-an',
  noData: 'Walay kapilian',
  loading: 'Nagkarga…',
  loadError: 'Napakyas ang hangyo',
  retry: 'Sulayi pag-usab',
  selectAll: 'Pilia tanan',
  deselectAll: 'Ayaw pilia tanan',
  clear: 'Hawani',
  removeValue: (label: string): string => `Tangtanga ang ${label}`,
  selectedCount: (count: number): string => `${count} ka butang ang napili`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Walay resulta' : `${count} ka resulta`),
  limitReached: (max: number): string => `Naabot na ang limitasyon sa pagpili nga ${max}`,
  search: 'Pangitaa',
  close: 'Isira',
  toggle: 'Ipakita ang mga kapilian',
  selectedValues: 'Napili nga mga bili',
  create: (text: string): string => `Idugang ang “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Nagkarga…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Walay butang',
  noResults: 'Walay nakit-an nga mitugma',
  loading: 'Nagkarga…',
  loadError: 'Napakyas ang pag-load sa mga butang',
  retry: 'Sulayi pag-usab',
  searchLabel: 'Pangitaa',
  selectAll: 'Pilia tanan',
  resultCount: '{count} ka resulta',
  selectionLimit: 'Naabot na ang limitasyon sa pagpili nga {max}',
  moved: 'Gibalhin ang {label} sa posisyon {position} sa {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Mga sugyot',
  noResults: 'Walay resulta',
  loading: 'Nagkarga…',
  loadError: 'Wala ma-load ang mga sugyot',
});
