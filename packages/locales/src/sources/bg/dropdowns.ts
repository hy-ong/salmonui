// Bulgarian text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Няма намерени резултати',
  noData: 'Няма опции',
  loading: 'Зареждане…',
  loadError: 'Неуспешна заявка',
  retry: 'Нов опит',
  selectAll: 'Избиране на всички',
  deselectAll: 'Премахване на целия избор',
  clear: 'Изчистване',
  removeValue: (label: string): string => `Премахване на ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `Избран е ${count} елемент` : `Избрани са ${count} елемента`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Няма резултати' : `${count} ${plural === 'one' ? 'резултат' : 'резултата'}`),
  limitReached: (max: number): string => `Достигнат е максималният брой избрани елементи: ${max}`,
  search: 'Търсене',
  close: 'Затваряне',
  toggle: 'Показване на опциите',
  selectedValues: 'Избрани стойности',
  create: (text: string): string => `Добавяне на „${text}“`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Зареждане…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Няма елементи',
  noResults: 'Няма намерени съвпадения',
  loading: 'Зареждане…',
  loadError: 'Елементите не можаха да бъдат заредени',
  retry: 'Нов опит',
  searchLabel: 'Търсене',
  selectAll: 'Избиране на всички',
  resultCount: { zero: 'Няма резултати', one: '{count} резултат', other: '{count} резултата' },
  selectionLimit: 'Достигнат е максималният брой избрани елементи: {max}',
  moved: 'Преместено: {label}, позиция {position} от {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Предложения',
  noResults: 'Няма резултати',
  loading: 'Зареждане…',
  loadError: 'Предложенията не можаха да бъдат заредени',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Налични',
  targetList: 'Избрани',
  moveToTarget: 'Преместване към избраните',
  moveToSource: 'Връщане към наличните',
  remove: 'Премахване на {label}',
  selectAll: 'Избиране на всички',
  searchLabel: 'Търсене',
  noData: 'Няма елементи',
  noResults: 'Няма намерени съвпадения',
  previousPage: 'Предишна страница',
  nextPage: 'Следваща страница',
});
