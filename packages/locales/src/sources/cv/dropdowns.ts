// Chuvash text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// Nouns stay singular after a number, so the counts need no plural forms.
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Нимӗн те тупӑнмарӗ',
  noData: 'Вариантсем ҫук',
  loading: 'Тиенет…',
  loadError: 'Ыйтӑва тума май килмерӗ',
  retry: 'Тепре хӑтлан',
  selectAll: 'Пурне те суйла',
  deselectAll: 'Суйлава тасат',
  clear: 'Тасат',
  removeValue: (label: string): string => `Кӑлар: ${label}`,
  selectedCount: (count: number): string => `${count} элемент суйланӑ`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Нимӗн те тупӑнмарӗ' : `Тупӑнчӗ: ${count}`),
  limitReached: (max: number): string => `Чи нумаййи ${max} элемент суйлама юрать`,
  search: 'Шыра',
  close: 'Хуп',
  toggle: 'Вариантсене кӑтарт',
  selectedValues: 'Суйланӑ пӗлтерӗшсем',
  create: (text: string): string => `Хуш: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Тиенет…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Элементсем ҫук',
  noResults: 'Нимӗн те тупӑнмарӗ',
  loading: 'Тиенет…',
  loadError: 'Элементсене тиеме май килмерӗ',
  retry: 'Тепре хӑтлан',
  searchLabel: 'Шыра',
  selectAll: 'Пурне те суйла',
  resultCount: { zero: 'Нимӗн те тупӑнмарӗ', one: 'Тупӑнчӗ: {count}', other: 'Тупӑнчӗ: {count}' },
  selectionLimit: 'Чи нумаййи {max} элемент суйлама юрать',
  moved: '{label}: куҫарнӑ, вырӑн {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Сӗнӳсем',
  noResults: 'Нимӗн те тупӑнмарӗ',
  loading: 'Тиенет…',
  loadError: 'Сӗнӳсене тиеме май килмерӗ',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Пурри',
  targetList: 'Суйланӑ',
  moveToTarget: 'Суйланисем патне куҫар',
  moveToSource: 'Пуррисем патне тавӑр',
  remove: 'Кӑлар: {label}',
  selectAll: 'Пурне те суйла',
  searchLabel: 'Шыра',
  noData: 'Элементсем ҫук',
  noResults: 'Нимӗн те тупӑнмарӗ',
  previousPage: 'Умӗнхи страница',
  nextPage: 'Тепӗр страница',
});
