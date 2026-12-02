// Azerbaijani (Cyrillic script) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Һеч нә тапылмады',
  noData: 'Сечим јохдур',
  loading: 'Јүкләнир…',
  loadError: 'Сорғу алынмады',
  retry: 'Јенидән ҹәһд ет',
  selectAll: 'Һамысыны сеч',
  deselectAll: 'Һамысынын сечимини ләғв ет',
  clear: 'Тәмизлә',
  removeValue: (label: string): string => `Сил: ${label}`,
  selectedCount: (count: number, _plural: Intl.LDMLPluralRule): string => `${count} елемент сечилиб`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, _plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Нәтиҹә јохдур' : `${count} нәтиҹә`),
  limitReached: (max: number): string => `Сечим лимитинә чатылыб: ${max}`,
  search: 'Ахтар',
  close: 'Бағла',
  toggle: 'Сечимләри ҝөстәр',
  selectedValues: 'Сечилмиш дәјәрләр',
  create: (text: string): string => `Әлавә ет: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Јүкләнир…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Елемент јохдур',
  noResults: 'Ујғунлуг тапылмады',
  loading: 'Јүкләнир…',
  loadError: 'Елементләри јүкләмәк мүмкүн олмады',
  retry: 'Јенидән ҹәһд ет',
  searchLabel: 'Ахтар',
  selectAll: 'Һамысыны сеч',
  resultCount: { zero: 'Нәтиҹә јохдур', one: '{count} нәтиҹә', other: '{count} нәтиҹә' },
  selectionLimit: 'Сечим лимитинә чатылыб: {max}',
  moved: '{label} көчүрүлдү: мөвге {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Тәклифләр',
  noResults: 'Нәтиҹә јохдур',
  loading: 'Јүкләнир…',
  loadError: 'Тәклифләри јүкләмәк мүмкүн олмады',
});
