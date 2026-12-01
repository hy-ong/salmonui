// Uzbek (Cyrillic) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Ҳеч нарса топилмади',
  noData: 'Вариантлар йўқ',
  loading: 'Юкланмоқда…',
  loadError: 'Сўров бажарилмади',
  retry: 'Қайта уриниш',
  selectAll: 'Ҳаммасини танлаш',
  deselectAll: 'Танловни бекор қилиш',
  clear: 'Тозалаш',
  removeValue: (label: string): string => `Олиб ташлаш: ${label}`,
  selectedCount: (count: number): string => `${count} та танланди`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Натижа йўқ' : `${count} та натижа`),
  limitReached: (max: number): string => `Танлаш чегарасига етилди: ${max}`,
  search: 'Қидириш',
  close: 'Ёпиш',
  toggle: 'Вариантларни кўрсатиш',
  selectedValues: 'Танланган қийматлар',
  create: (text: string): string => `Қўшиш: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Юкланмоқда…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Элементлар йўқ',
  noResults: 'Мос элемент топилмади',
  loading: 'Юкланмоқда…',
  loadError: 'Элементларни юклаб бўлмади',
  retry: 'Қайта уриниш',
  searchLabel: 'Қидириш',
  selectAll: 'Ҳаммасини танлаш',
  resultCount: { zero: 'Натижа йўқ', one: '{count} та натижа', other: '{count} та натижа' },
  selectionLimit: 'Танлаш чегарасига етилди: {max}',
  moved: '{label}: янги ўрин {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Таклифлар',
  noResults: 'Натижа йўқ',
  loading: 'Юкланмоқда…',
  loadError: 'Таклифларни юклаб бўлмади',
});
