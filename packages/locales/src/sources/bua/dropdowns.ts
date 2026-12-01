// Buryat text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// Nouns stay singular after a number, so the counts need no plural forms.
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Юуншье олдобогүй',
  noData: 'Хубилбари үгы',
  loading: 'Ашаалжа байна…',
  loadError: 'Асуулга бүтэбэгүй',
  retry: 'Дахин оролдохо',
  selectAll: 'Бүгэдыень шэлэхэ',
  deselectAll: 'Шэлэлгые болюулха',
  clear: 'Сэбэрлэхэ',
  removeValue: (label: string): string => `Хасаха: ${label}`,
  selectedCount: (count: number): string => `Шэлэгдээ: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Үрэ дүн үгы' : `Үрэ дүн: ${count}`),
  limitReached: (max: number): string => `Шэлэлгын хизаарта хүрөө: ${max}`,
  search: 'Бэдэрхэ',
  close: 'Хааха',
  toggle: 'Хубилбаринуудые харуулха',
  selectedValues: 'Шэлэгдэһэн удханууд',
  create: (text: string): string => `Нэмэхэ: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ашаалжа байна…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Зүйл үгы',
  noResults: 'Таарамжа олдобогүй',
  loading: 'Ашаалжа байна…',
  loadError: 'Зүйлнүүдые ашаалжа шадабагүй',
  retry: 'Дахин оролдохо',
  searchLabel: 'Бэдэрхэ',
  selectAll: 'Бүгэдыень шэлэхэ',
  resultCount: { zero: 'Үрэ дүн үгы', other: 'Үрэ дүн: {count}' },
  selectionLimit: 'Шэлэлгын хизаарта хүрөө: {max}',
  moved: 'Зөөгдөө: {label}, байра {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Дурадхалнууд',
  noResults: 'Үрэ дүн үгы',
  loading: 'Ашаалжа байна…',
  loadError: 'Дурадхалнуудые ашаалжа шадабагүй',
});
