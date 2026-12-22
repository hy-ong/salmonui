// Quechua text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Manam imapas tarikunchu',
  noData: 'Manam akllana kanchu',
  loading: 'Apamukuchkan…',
  loadError: 'Mañakuyqa manam ruwakurqanchu',
  retry: 'Yapamanta kallpachakuy',
  selectAll: 'Llapanta akllay',
  deselectAll: 'Llapan akllasqata saqiy',
  clear: 'Pichay',
  removeValue: (label: string): string => `Hurquy: ${label}`,
  selectedCount: (count: number): string => `Akllasqa: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Manam imapas tarikunchu' : `Tarisqa: ${count}`),
  limitReached: (max: number): string => `Manam aswan achkata akllayta atikunchu: ${max}`,
  search: 'Maskay',
  close: 'Wichqay',
  toggle: 'Akllanakunata rikuchiy',
  selectedValues: 'Akllasqa chanikuna',
  create: (text: string): string => `Yapay: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Apamukuchkan…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Manam imapas kanchu',
  noResults: 'Manam imapas tarikunchu',
  loading: 'Apamukuchkan…',
  loadError: 'Listaqa manam apamukurqanchu',
  retry: 'Yapamanta kallpachakuy',
  searchLabel: 'Maskay',
  selectAll: 'Llapanta akllay',
  resultCount: { zero: 'Manam imapas tarikunchu', other: 'Tarisqa: {count}' },
  selectionLimit: 'Manam aswan achkata akllayta atikunchu: {max}',
  moved: 'Kuyuchisqa: {label}. Musuq ñiqin: {position}, llapan {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Yuyaychaykuna',
  noResults: 'Manam imapas tarikunchu',
  loading: 'Apamukuchkan…',
  loadError: 'Yuyaychaykunaqa manam apamukurqanchu',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Kaqkuna',
  targetList: 'Akllasqakuna',
  moveToTarget: 'Akllasqakunaman astay',
  moveToSource: 'Kaqkunaman kutichiy',
  remove: 'Hurquy: {label}',
  selectAll: 'Llapanta akllay',
  searchLabel: 'Maskay',
  noData: 'Manam imapas kanchu',
  noResults: 'Manam imapas tarikunchu',
  previousPage: 'Ñawpaq panqa',
  nextPage: 'Qatiq panqa',
});
