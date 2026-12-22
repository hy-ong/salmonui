// Kazakh (Cyrillic script) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Нәтиже табылмады',
  noData: 'Опциялар жоқ',
  loading: 'Жүктелуде…',
  loadError: 'Сұрау орындалмады',
  retry: 'Қайталап көру',
  selectAll: 'Барлығын таңдау',
  deselectAll: 'Барлығын таңдаудан алу',
  clear: 'Тазалау',
  removeValue: (label: string): string => `Алып тастау: ${label}`,
  selectedCount: (count: number, _plural: Intl.LDMLPluralRule): string => `${count} элемент таңдалды`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, _plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Нәтиже жоқ' : `${count} нәтиже`),
  limitReached: (max: number): string => `Таңдау шегіне жетті: ${max}`,
  search: 'Іздеу',
  close: 'Жабу',
  toggle: 'Опцияларды көрсету',
  selectedValues: 'Таңдалған мәндер',
  create: (text: string): string => `Қосу: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Жүктелуде…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Элементтер жоқ',
  noResults: 'Сәйкестік табылмады',
  loading: 'Жүктелуде…',
  loadError: 'Элементтерді жүктеу мүмкін болмады',
  retry: 'Қайталап көру',
  searchLabel: 'Іздеу',
  selectAll: 'Барлығын таңдау',
  resultCount: '{count} нәтиже',
  selectionLimit: 'Таңдау шегіне жетті: {max}',
  moved: '{label} жылжытылды, жаңа орны: {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Ұсыныстар',
  noResults: 'Нәтиже жоқ',
  loading: 'Жүктелуде…',
  loadError: 'Ұсыныстарды жүктеу мүмкін болмады',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Қолжетімді',
  targetList: 'Таңдалған',
  moveToTarget: 'Таңдалғандарға жылжыту',
  moveToSource: 'Қолжетімділерге қайтару',
  remove: 'Алып тастау: {label}',
  selectAll: 'Барлығын таңдау',
  searchLabel: 'Іздеу',
  noData: 'Элементтер жоқ',
  noResults: 'Сәйкестік табылмады',
  previousPage: 'Алдыңғы бет',
  nextPage: 'Келесі бет',
});
