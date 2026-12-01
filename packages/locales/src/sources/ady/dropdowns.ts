// Adyghe text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// A noun keeps its singular form after a number, so the counts need no plural forms.
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Зи къагъотыгъэп',
  noData: 'Амалхэр щыӀэхэп',
  loading: 'Къехьы…',
  loadError: 'ЛъэӀур хъугъэп',
  retry: 'Джыри зэ ушэт',
  selectAll: 'ЗэкӀэ хэх',
  deselectAll: 'Хэхыгъэр Ӏух',
  clear: 'Гъэкъабз',
  removeValue: (label: string): string => `Ӏух: ${label}`,
  selectedCount: (count: number): string => `Хэхыгъэр: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Зи къагъотыгъэп' : `Къагъотыгъэр: ${count}`),
  limitReached: (max: number): string => `Анахь бэу хэпхын плъэкӀыщтыр: ${max}`,
  search: 'Лъыхъу',
  close: 'ЗэфашӀ',
  toggle: 'Амалхэр гъэлъэгъо',
  selectedValues: 'Хэхыгъэ мыхьанэхэр',
  create: (text: string): string => `Хэгъахъу: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Къехьы…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Пкъыгъохэр щыӀэхэп',
  noResults: 'Зи къагъотыгъэп',
  loading: 'Къехьы…',
  loadError: 'Пкъыгъохэр къэхьын хъугъэп',
  retry: 'Джыри зэ ушэт',
  searchLabel: 'Лъыхъу',
  selectAll: 'ЗэкӀэ хэх',
  resultCount: { zero: 'Зи къагъотыгъэп', other: 'Къагъотыгъэр: {count}' },
  selectionLimit: 'Анахь бэу хэпхын плъэкӀыщтыр: {max}',
  moved: '{label}: агъэкӀотагъ, чӀыпӀэ {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Гупшысэхэр',
  noResults: 'Зи къагъотыгъэп',
  loading: 'Къехьы…',
  loadError: 'Гупшысэхэр къэхьын хъугъэп',
});
