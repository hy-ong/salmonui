// uk text of the @salmonui/dropdowns families (see ../uk.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// The counts follow a label, so they need no plural forms.
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Нічого не знайдено',
  noData: 'Немає варіантів',
  loading: 'Завантаження…',
  loadError: 'Не вдалося виконати запит',
  retry: 'Спробувати ще раз',
  selectAll: 'Вибрати все',
  deselectAll: 'Скасувати вибір усіх',
  clear: 'Очистити',
  removeValue: (label: string): string => `Вилучити: ${label}`,
  selectedCount: (count: number): string => `Вибрано: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Немає результатів' : `Знайдено результатів: ${count}`),
  limitReached: (max: number): string => `Досягнуто межі вибору: ${max}`,
  search: 'Пошук',
  close: 'Закрити',
  toggle: 'Показати варіанти',
  selectedValues: 'Вибрані значення',
  create: (text: string): string => `Додати «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Завантаження…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Немає елементів',
  noResults: 'Збігів не знайдено',
  loading: 'Завантаження…',
  loadError: 'Не вдалося завантажити елементи',
  retry: 'Спробувати ще раз',
  searchLabel: 'Пошук',
  selectAll: 'Вибрати все',
  resultCount: /* @__PURE__ */ Object.freeze({
    zero: 'Немає результатів',
    one: '{count} результат',
    few: '{count} результати',
    many: '{count} результатів',
    other: '{count} результату',
  }),
  selectionLimit: 'Досягнуто межі вибору: {max}',
  moved: 'Переміщено: {label}. Позиція {position} з {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Підказки',
  noResults: 'Немає результатів',
  loading: 'Завантаження…',
  loadError: 'Не вдалося завантажити підказки',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Доступні',
  targetList: 'Вибрані',
  moveToTarget: 'Перемістити до вибраних',
  moveToSource: 'Повернути до доступних',
  remove: 'Вилучити: {label}',
  selectAll: 'Вибрати все',
  searchLabel: 'Пошук',
  noData: 'Немає елементів',
  noResults: 'Збігів не знайдено',
  previousPage: 'Попередня сторінка',
  nextPage: 'Наступна сторінка',
});
