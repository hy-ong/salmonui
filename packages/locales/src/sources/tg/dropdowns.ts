// Tajik (Cyrillic) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Ҳеҷ натиҷа ёфт нашуд',
  noData: 'Ҳеҷ имкон нест',
  loading: 'Боргирӣ…',
  loadError: 'Дархост ноком шуд',
  retry: 'Аз нав кӯшиш кардан',
  selectAll: 'Ҳамаро интихоб кардан',
  deselectAll: 'Бекор кардани ҳама интихоб',
  clear: 'Тоза кардан',
  removeValue: (label: string): string => `Нест кардан: ${label}`,
  selectedCount: (count: number): string => `Интихобшуда: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Натиҷа нест' : `${count} натиҷа`),
  limitReached: (max: number): string => `Ба ҳадди интихоб расид: ${max}`,
  search: 'Ҷустуҷӯ',
  close: 'Пӯшидан',
  toggle: 'Нишон додани имконот',
  selectedValues: 'Қиматҳои интихобшуда',
  create: (text: string): string => `Илова кардан: «${text}»`,
});

export const select = dropdown;

export const combobox = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Боргирӣ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ҳеҷ унсур нест',
  noResults: 'Ҳеҷ мувофиқат ёфт нашуд',
  loading: 'Боргирӣ…',
  loadError: 'Боргирии унсурҳо ноком шуд',
  retry: 'Аз нав кӯшиш кардан',
  searchLabel: 'Ҷустуҷӯ',
  selectAll: 'Ҳамаро интихоб кардан',
  resultCount: { zero: 'Натиҷа нест', one: '{count} натиҷа', other: '{count} натиҷа' },
  selectionLimit: 'Ба ҳадди интихоб расид: {max}',
  moved: 'Кӯчонида шуд: {label}. Мавқеи {position} аз {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Пешниҳодҳо',
  noResults: 'Натиҷа нест',
  loading: 'Боргирӣ…',
  loadError: 'Боргирии пешниҳодҳо ноком шуд',
});
