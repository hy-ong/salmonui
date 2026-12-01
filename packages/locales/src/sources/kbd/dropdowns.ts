// Kabardian text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// A noun keeps its singular form after a number, so the counts need no plural forms.
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Зыри къагъуэтакъым',
  noData: 'Ӏэмалхэр щыӀэкъым',
  loading: 'Къехь…',
  loadError: 'ЛъэӀур хъуакъым',
  retry: 'Аргуэру щӀэдзэж',
  selectAll: 'Псори къыхэх',
  deselectAll: 'Къыхэхар иӀых',
  clear: 'Гъэкъабзэ',
  removeValue: (label: string): string => `ИӀых: ${label}`,
  selectedCount: (count: number): string => `Къыхэхар: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Зыри къагъуэтакъым' : `Къагъуэтар: ${count}`),
  limitReached: (max: number): string => `Нэхъыбэу къыхэпх хъунур: ${max}`,
  search: 'Лъыхъуэ',
  close: 'ЗэхуэщӀ',
  toggle: 'Ӏэмалхэр гъэлъагъуэ',
  selectedValues: 'Къыхэха мыхьэнэхэр',
  create: (text: string): string => `Хэгъахъуэ: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Къехь…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Пкъыгъуэхэр щыӀэкъым',
  noResults: 'Зыри къагъуэтакъым',
  loading: 'Къехь…',
  loadError: 'Пкъыгъуэхэр къэхьын хъуакъым',
  retry: 'Аргуэру щӀэдзэж',
  searchLabel: 'Лъыхъуэ',
  selectAll: 'Псори къыхэх',
  resultCount: { zero: 'Зыри къагъуэтакъым', other: 'Къагъуэтар: {count}' },
  selectionLimit: 'Нэхъыбэу къыхэпх хъунур: {max}',
  moved: '{label}: ягъэкӀуэтащ, щӀыпӀэ {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Гупсысэхэр',
  noResults: 'Зыри къагъуэтакъым',
  loading: 'Къехь…',
  loadError: 'Гупсысэхэр къэхьын хъуакъым',
});
