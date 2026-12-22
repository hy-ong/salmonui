// Mongolian (Cyrillic script) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Илэрц олдсонгүй',
  noData: 'Сонголт алга',
  loading: 'Ачаалж байна…',
  loadError: 'Хүсэлт амжилтгүй болсон',
  retry: 'Дахин оролдох',
  selectAll: 'Бүгдийг сонгох',
  deselectAll: 'Бүх сонголтыг болиулах',
  clear: 'Арилгах',
  removeValue: (label: string): string => `Хасах: ${label}`,
  selectedCount: (count: number): string => `${count} зүйл сонгосон`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Илэрц алга' : `${count} илэрц`),
  limitReached: (max: number): string => `Сонголтын дээд хязгаарт хүрсэн: ${max}`,
  search: 'Хайх',
  close: 'Хаах',
  toggle: 'Сонголтуудыг харуулах',
  selectedValues: 'Сонгосон утгууд',
  create: (text: string): string => `Нэмэх: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ачаалж байна…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Зүйл алга',
  noResults: 'Тохирох зүйл олдсонгүй',
  loading: 'Ачаалж байна…',
  loadError: 'Зүйлсийг ачаалж чадсангүй',
  retry: 'Дахин оролдох',
  searchLabel: 'Хайх',
  selectAll: 'Бүгдийг сонгох',
  resultCount: { zero: 'Илэрц алга', one: '{count} илэрц', other: '{count} илэрц' },
  selectionLimit: 'Сонголтын дээд хязгаарт хүрсэн: {max}',
  moved: 'Зөөсөн: {label}, шинэ байрлал: {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Санал болголтууд',
  noResults: 'Илэрц алга',
  loading: 'Ачаалж байна…',
  loadError: 'Санал болголтуудыг ачаалж чадсангүй',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Боломжтой',
  targetList: 'Сонгосон',
  moveToTarget: 'Сонгосон руу зөөх',
  moveToSource: 'Боломжтой руу буцаах',
  remove: 'Хасах: {label}',
  selectAll: 'Бүгдийг сонгох',
  searchLabel: 'Хайх',
  noData: 'Зүйл алга',
  noResults: 'Тохирох зүйл олдсонгүй',
  previousPage: 'Өмнөх хуудас',
  nextPage: 'Дараагийн хуудас',
});
