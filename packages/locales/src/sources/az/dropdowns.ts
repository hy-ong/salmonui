// Azerbaijani (Latin script) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Heç nə tapılmadı',
  noData: 'Seçim yoxdur',
  loading: 'Yüklənir…',
  loadError: 'Sorğu alınmadı',
  retry: 'Yenidən cəhd et',
  selectAll: 'Hamısını seç',
  deselectAll: 'Hamısının seçimini ləğv et',
  clear: 'Təmizlə',
  removeValue: (label: string): string => `Sil: ${label}`,
  selectedCount: (count: number, _plural: Intl.LDMLPluralRule): string => `${count} element seçilib`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, _plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Nəticə yoxdur' : `${count} nəticə`),
  limitReached: (max: number): string => `Seçim limitinə çatılıb: ${max}`,
  search: 'Axtar',
  close: 'Bağla',
  toggle: 'Seçimləri göstər',
  selectedValues: 'Seçilmiş dəyərlər',
  create: (text: string): string => `Əlavə et: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Yüklənir…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Element yoxdur',
  noResults: 'Uyğunluq tapılmadı',
  loading: 'Yüklənir…',
  loadError: 'Elementləri yükləmək mümkün olmadı',
  retry: 'Yenidən cəhd et',
  searchLabel: 'Axtar',
  selectAll: 'Hamısını seç',
  resultCount: { zero: 'Nəticə yoxdur', one: '{count} nəticə', other: '{count} nəticə' },
  selectionLimit: 'Seçim limitinə çatılıb: {max}',
  moved: '{label} köçürüldü: mövqe {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Təkliflər',
  noResults: 'Nəticə yoxdur',
  loading: 'Yüklənir…',
  loadError: 'Təklifləri yükləmək mümkün olmadı',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Mövcud',
  targetList: 'Seçilmiş',
  moveToTarget: 'Seçilmişlərə köçür',
  moveToSource: 'Mövcudlara qaytar',
  remove: 'Sil: {label}',
  selectAll: 'Hamısını seç',
  searchLabel: 'Axtar',
  noData: 'Element yoxdur',
  noResults: 'Uyğunluq tapılmadı',
  previousPage: 'Əvvəlki səhifə',
  nextPage: 'Növbəti səhifə',
});
