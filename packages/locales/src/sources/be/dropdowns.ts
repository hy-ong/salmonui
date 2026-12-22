// Belarusian text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Нічога не знойдзена',
  noData: 'Няма варыянтаў',
  loading: 'Загрузка…',
  loadError: 'Не ўдалося выканаць запыт',
  retry: 'Паспрабаваць зноў',
  selectAll: 'Выбраць усё',
  deselectAll: 'Скасаваць выбар усяго',
  clear: 'Ачысціць',
  removeValue: (label: string): string => `Выдаліць: ${label}`,
  selectedCount: (count: number): string => `Выбрана: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Няма вынікаў' : `${count} ${plural === 'one' ? 'вынік' : plural === 'few' ? 'вынікі' : plural === 'many' ? 'вынікаў' : 'выніку'}`,
  limitReached: (max: number): string => `Дасягнуты ліміт выбару: ${max}`,
  search: 'Пошук',
  close: 'Закрыць',
  toggle: 'Паказаць варыянты',
  selectedValues: 'Выбраныя значэнні',
  create: (text: string): string => `Дадаць «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Загрузка…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Няма элементаў',
  noResults: 'Няма супадзенняў',
  loading: 'Загрузка…',
  loadError: 'Не ўдалося загрузіць элементы',
  retry: 'Паспрабаваць зноў',
  searchLabel: 'Пошук',
  selectAll: 'Выбраць усё',
  resultCount: { zero: 'Няма вынікаў', one: '{count} вынік', few: '{count} вынікі', many: '{count} вынікаў', other: '{count} выніку' },
  selectionLimit: 'Дасягнуты ліміт выбару: {max}',
  moved: 'Перамешчана: {label}. Пазіцыя {position} з {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Прапановы',
  noResults: 'Няма вынікаў',
  loading: 'Загрузка…',
  loadError: 'Не ўдалося загрузіць прапановы',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Даступныя',
  targetList: 'Выбраныя',
  moveToTarget: 'Перамясціць у выбраныя',
  moveToSource: 'Вярнуць у даступныя',
  remove: 'Выдаліць: {label}',
  selectAll: 'Выбраць усё',
  searchLabel: 'Пошук',
  noData: 'Няма элементаў',
  noResults: 'Няма супадзенняў',
  previousPage: 'Папярэдняя старонка',
  nextPage: 'Наступная старонка',
});
