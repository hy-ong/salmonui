// tr text of the @salmonui/dropdowns families (see ../tr.ts). Turkish nouns
// stay singular after a number, so the texts need no plural category.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Sonuç bulunamadı',
  noData: 'Seçenek yok',
  loading: 'Yükleniyor…',
  loadError: 'İstek başarısız oldu',
  retry: 'Yeniden dene',
  selectAll: 'Tümünü seç',
  deselectAll: 'Tüm seçimleri kaldır',
  clear: 'Temizle',
  removeValue: (label: string): string => `Kaldır: ${label}`,
  selectedCount: (count: number): string => `${count} öğe seçildi`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Sonuç yok' : `${count} sonuç`),
  limitReached: (max: number): string => `Seçim sınırına ulaşıldı: ${max}`,
  search: 'Ara',
  close: 'Kapat',
  toggle: 'Seçenekleri göster',
  selectedValues: 'Seçilen değerler',
  create: (text: string): string => `Ekle: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Yükleniyor…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Öğe yok',
  noResults: 'Eşleşme bulunamadı',
  loading: 'Yükleniyor…',
  loadError: 'Öğeler yüklenemedi',
  retry: 'Yeniden dene',
  searchLabel: 'Ara',
  selectAll: 'Tümünü seç',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Sonuç yok', one: '{count} sonuç', other: '{count} sonuç' }),
  selectionLimit: 'Seçim sınırına ulaşıldı: {max}',
  moved: '{label} taşındı, yeni konum: {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Öneriler',
  noResults: 'Sonuç yok',
  loading: 'Yükleniyor…',
  loadError: 'Öneriler yüklenemedi',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Kullanılabilir',
  targetList: 'Seçilen',
  moveToTarget: 'Seçilenlere taşı',
  moveToSource: 'Kullanılabilirlere geri taşı',
  remove: 'Kaldır: {label}',
  selectAll: 'Tümünü seç',
  searchLabel: 'Ara',
  noData: 'Öğe yok',
  noResults: 'Eşleşme bulunamadı',
  previousPage: 'Önceki sayfa',
  nextPage: 'Sonraki sayfa',
});
