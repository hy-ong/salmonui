// Sakha (Yakut) text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Туох да көстүбэтэ',
  noData: 'Барыллар суохтар',
  loading: 'Хачайданар…',
  loadError: 'Ыйытык сатаммата',
  retry: 'Хатылааһын',
  selectAll: 'Барытын талыы',
  deselectAll: 'Талыыны көтүрүү',
  clear: 'Ыраастааһын',
  removeValue: (label: string): string => `Уһулуу: ${label}`,
  selectedCount: (count: number): string => `Талыллыбыт: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Түмүк суох' : `Түмүк: ${count}`),
  limitReached: (max: number): string => `Талыы муҥутуура ситтэ: ${max}`,
  search: 'Көрдөөһүн',
  close: 'Сабыы',
  toggle: 'Барыллары көрдөрүү',
  selectedValues: 'Талыллыбыт суолталар',
  create: (text: string): string => `Эбии: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Хачайданар…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Элэмиэннэр суохтар',
  noResults: 'Сөп түбэһэр туох да көстүбэтэ',
  loading: 'Хачайданар…',
  loadError: 'Элэмиэннэри хачайдааһын сатаммата',
  retry: 'Хатылааһын',
  searchLabel: 'Көрдөөһүн',
  selectAll: 'Барытын талыы',
  resultCount: { zero: 'Түмүк суох', other: 'Түмүк: {count}' },
  selectionLimit: 'Талыы муҥутуура ситтэ: {max}',
  moved: 'Көһөрүлүннэ: {label}. Миэстэтэ: {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Этиилэр',
  noResults: 'Туох да көстүбэтэ',
  loading: 'Хачайданар…',
  loadError: 'Этиилэри хачайдыыр кыах суох буолла',
});
