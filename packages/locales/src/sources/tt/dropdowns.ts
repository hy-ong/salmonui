// Tatar text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Нәтиҗәләр табылмады',
  noData: 'Вариантлар юк',
  loading: 'Йөкләнә…',
  loadError: 'Сорау уңышсыз булды',
  retry: 'Кабатлау',
  selectAll: 'Барысын да сайлау',
  deselectAll: 'Сайлауны бетерү',
  clear: 'Чистарту',
  removeValue: (label: string): string => `Бетерү: ${label}`,
  selectedCount: (count: number): string => `Сайланган: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Нәтиҗә юк' : `${count} нәтиҗә`),
  limitReached: (max: number): string => `Сайлау чигенә җиттегез: ${max}`,
  search: 'Эзләү',
  close: 'Ябу',
  toggle: 'Вариантларны күрсәтү',
  selectedValues: 'Сайланган кыйммәтләр',
  create: (text: string): string => `Өстәү: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Йөкләнә…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Элементлар юк',
  noResults: 'Туры килүләр табылмады',
  loading: 'Йөкләнә…',
  loadError: 'Элементларны йөкләп булмады',
  retry: 'Кабатлау',
  searchLabel: 'Эзләү',
  selectAll: 'Барысын да сайлау',
  resultCount: { zero: 'Нәтиҗә юк', other: '{count} нәтиҗә' },
  selectionLimit: 'Сайлау чигенә җиттегез: {max}',
  moved: '{label} күчерелде, яңа урын: {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Тәкъдимнәр',
  noResults: 'Нәтиҗә юк',
  loading: 'Йөкләнә…',
  loadError: 'Тәкъдимнәрне йөкләп булмады',
});
