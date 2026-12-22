// Kyrgyz text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Эч нерсе табылган жок',
  noData: 'Тандоо үчүн эч нерсе жок',
  loading: 'Жүктөлүүдө…',
  loadError: 'Суроо-талап аткарылган жок',
  retry: 'Кайталоо',
  selectAll: 'Баарын тандоо',
  deselectAll: 'Баарын тандоодон чыгаруу',
  clear: 'Тазалоо',
  removeValue: (label: string): string => `Алып салуу: ${label}`,
  selectedCount: (count: number): string => `${count} нерсе тандалды`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Натыйжа жок' : `${count} натыйжа`),
  limitReached: (max: number): string => `Тандоо чегине жетти: ${max}`,
  search: 'Издөө',
  close: 'Жабуу',
  toggle: 'Варианттарды көрсөтүү',
  selectedValues: 'Тандалган маанилер',
  create: (text: string): string => `Кошуу: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Жүктөлүүдө…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Эч нерсе жок',
  noResults: 'Дал келген эч нерсе табылган жок',
  loading: 'Жүктөлүүдө…',
  loadError: 'Тизме жүктөлгөн жок',
  retry: 'Кайталоо',
  searchLabel: 'Издөө',
  selectAll: 'Баарын тандоо',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Натыйжа жок', one: '{count} натыйжа', other: '{count} натыйжа' }),
  selectionLimit: 'Тандоо чегине жетти: {max}',
  moved: '{label}: жаңы орду {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Сунуштар',
  noResults: 'Натыйжа жок',
  loading: 'Жүктөлүүдө…',
  loadError: 'Сунуштар жүктөлгөн жок',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Жеткиликтүү',
  targetList: 'Тандалган',
  moveToTarget: 'Тандалгандарга жылдыруу',
  moveToSource: 'Жеткиликтүүлөргө кайтаруу',
  remove: 'Алып салуу: {label}',
  selectAll: 'Баарын тандоо',
  searchLabel: 'Издөө',
  noData: 'Эч нерсе жок',
  noResults: 'Дал келген эч нерсе табылган жок',
  previousPage: 'Мурунку барак',
  nextPage: 'Кийинки барак',
});
