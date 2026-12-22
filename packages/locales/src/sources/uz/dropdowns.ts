// Uzbek (Latin) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Hech narsa topilmadi',
  noData: 'Variantlar yoʻq',
  loading: 'Yuklanmoqda…',
  loadError: 'Soʻrov bajarilmadi',
  retry: 'Qayta urinish',
  selectAll: 'Hammasini tanlash',
  deselectAll: 'Tanlovni bekor qilish',
  clear: 'Tozalash',
  removeValue: (label: string): string => `Olib tashlash: ${label}`,
  selectedCount: (count: number): string => `${count} ta tanlandi`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Natija yoʻq' : `${count} ta natija`),
  limitReached: (max: number): string => `Tanlash chegarasiga yetildi: ${max}`,
  search: 'Qidirish',
  close: 'Yopish',
  toggle: 'Variantlarni koʻrsatish',
  selectedValues: 'Tanlangan qiymatlar',
  create: (text: string): string => `Qoʻshish: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Yuklanmoqda…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Elementlar yoʻq',
  noResults: 'Mos element topilmadi',
  loading: 'Yuklanmoqda…',
  loadError: 'Elementlarni yuklab boʻlmadi',
  retry: 'Qayta urinish',
  searchLabel: 'Qidirish',
  selectAll: 'Hammasini tanlash',
  resultCount: { zero: 'Natija yoʻq', one: '{count} ta natija', other: '{count} ta natija' },
  selectionLimit: 'Tanlash chegarasiga yetildi: {max}',
  moved: '{label}: yangi oʻrin {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Takliflar',
  noResults: 'Natija yoʻq',
  loading: 'Yuklanmoqda…',
  loadError: 'Takliflarni yuklab boʻlmadi',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Mavjud',
  targetList: 'Tanlangan',
  moveToTarget: 'Tanlanganlarga oʻtkazish',
  moveToSource: 'Mavjudlarga qaytarish',
  remove: 'Olib tashlash: {label}',
  selectAll: 'Hammasini tanlash',
  searchLabel: 'Qidirish',
  noData: 'Elementlar yoʻq',
  noResults: 'Mos element topilmadi',
  previousPage: 'Oldingi sahifa',
  nextPage: 'Keyingi sahifa',
});
