// Macedonian text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Нема резултати',
  noData: 'Нема опции',
  loading: 'Се вчитува…',
  loadError: 'Барањето не успеа',
  retry: 'Обиди се повторно',
  selectAll: 'Избери ги сите',
  deselectAll: 'Поништи го изборот на сите',
  clear: 'Исчисти',
  removeValue: (label: string): string => `Отстрани: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `Избрана е ${count} ставка` : `Избрани се ${count} ставки`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Нема резултати' : `${count} ${plural === 'one' ? 'резултат' : 'резултати'}`),
  limitReached: (max: number): string => `Достигнато е ограничувањето на изборот: ${max}`,
  search: 'Пребарај',
  close: 'Затвори',
  toggle: 'Прикажи ги опциите',
  selectedValues: 'Избрани вредности',
  create: (text: string): string => `Додај „${text}“`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Се вчитува…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Нема ставки',
  noResults: 'Нема совпаѓања',
  loading: 'Се вчитува…',
  loadError: 'Ставките не се вчитаа',
  retry: 'Обиди се повторно',
  searchLabel: 'Пребарај',
  selectAll: 'Избери ги сите',
  resultCount: { zero: 'Нема резултати', one: '{count} резултат', other: '{count} резултати' },
  selectionLimit: 'Достигнато е ограничувањето на изборот: {max}',
  moved: '{label}: новата позиција е {position} од {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Предлози',
  noResults: 'Нема резултати',
  loading: 'Се вчитува…',
  loadError: 'Предлозите не се вчитаа',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Достапни',
  targetList: 'Избрани',
  moveToTarget: 'Премести во избрани',
  moveToSource: 'Врати во достапни',
  remove: 'Отстрани: {label}',
  selectAll: 'Избери ги сите',
  searchLabel: 'Пребарај',
  noData: 'Нема ставки',
  noResults: 'Нема совпаѓања',
  previousPage: 'Претходна страница',
  nextPage: 'Следна страница',
});
