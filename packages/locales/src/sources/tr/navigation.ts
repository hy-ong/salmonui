// tr text of the @salmonui/navigation families (see ../tr.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Sayfalama',
  firstPage: 'İlk sayfa',
  previousPage: 'Önceki sayfa',
  nextPage: 'Sonraki sayfa',
  lastPage: 'Son sayfa',
  previousPages: 'Önceki sayfalar',
  nextPages: 'Sonraki sayfalar',
  pageButton: 'Sayfa {page}',
  pageLabel: '',
  pagerInfo: 'Sayfa {page} / {pageCount}',
  pagerInfoUnknown: 'Sayfa {page}',
  pagerItems: { one: '({count} öğe)', other: '({count} öğe)' },
  pageSize: 'Sayfa başına öğe',
  allItems: 'Tümü',
  goToPage: 'Sayfaya git',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Gezinti yolu',
  ellipsis: 'Gizli gezinti yolu öğelerini göster',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'döngülü gösterim',
  slide: 'slayt',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Önceki slayt',
  next: 'Sonraki slayt',
  play: 'Otomatik slayt gösterisini başlat',
  pause: 'Otomatik slayt gösterisini durdur',
  indicators: 'Gösterilecek slaydı seç',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slayt ${index}: ${label}` : `Slayt ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Kenar çubuğu',
  toggle: 'Kenar çubuğunu göster/gizle',
  collapse: 'Kenar çubuğunu daralt',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'İsteğe bağlı',
  invalid: 'Hata',
  completed: 'Tamamlandı',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Sekmeleri geri kaydır',
  scrollForward: 'Sekmeleri ileri kaydır',
  moreTabs: 'Diğer sekmeler',
  close: 'Kapat',
  addTab: 'Sekme ekle',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Diğer',
  scrollBack: 'Geri kaydır',
  scrollForward: 'İleri kaydır',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Yükleniyor…',
  loadError: 'Yüklenemedi',
  retry: 'Yeniden dene',
  rename: 'Yeniden adlandır: {label}',
  moved: { '=1': '{label} taşındı', one: '{count} öğe taşındı', other: '{count} öğe taşındı' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Ana menü',
});
