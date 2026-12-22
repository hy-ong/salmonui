// ru text of the @salmonui/dropdowns families (see ../ru.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// The counts follow a label, so they need no plural forms.
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Ничего не найдено',
  noData: 'Нет вариантов',
  loading: 'Загрузка…',
  loadError: 'Не удалось выполнить запрос',
  retry: 'Повторить попытку',
  selectAll: 'Выбрать все',
  deselectAll: 'Снять выбор со всех',
  clear: 'Очистить',
  removeValue: (label: string): string => `Удалить: ${label}`,
  selectedCount: (count: number): string => `Выбрано: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Нет результатов' : `Найдено результатов: ${count}`),
  limitReached: (max: number): string => `Достигнут предел выбора: ${max}`,
  search: 'Поиск',
  close: 'Закрыть',
  toggle: 'Показать варианты',
  selectedValues: 'Выбранные значения',
  create: (text: string): string => `Добавить «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Загрузка…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Нет элементов',
  noResults: 'Совпадений не найдено',
  loading: 'Загрузка…',
  loadError: 'Не удалось загрузить элементы',
  retry: 'Повторить попытку',
  searchLabel: 'Поиск',
  selectAll: 'Выбрать все',
  resultCount: /* @__PURE__ */ Object.freeze({
    zero: 'Нет результатов',
    one: '{count} результат',
    few: '{count} результата',
    many: '{count} результатов',
    other: '{count} результата',
  }),
  selectionLimit: 'Достигнут предел выбора: {max}',
  moved: 'Перемещено: {label}. Позиция {position} из {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Подсказки',
  noResults: 'Нет результатов',
  loading: 'Загрузка…',
  loadError: 'Не удалось загрузить подсказки',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Доступные',
  targetList: 'Выбранные',
  moveToTarget: 'Переместить в выбранные',
  moveToSource: 'Вернуть в доступные',
  remove: 'Удалить: {label}',
  selectAll: 'Выбрать все',
  searchLabel: 'Поиск',
  noData: 'Нет элементов',
  noResults: 'Совпадений не найдено',
  previousPage: 'Предыдущая страница',
  nextPage: 'Следующая страница',
});
