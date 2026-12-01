// Sundanese text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Panomeran kaca',
  firstPage: 'Kaca kahiji',
  previousPage: 'Kaca saméméhna',
  nextPage: 'Kaca saterusna',
  lastPage: 'Kaca panungtung',
  previousPages: 'Kaca-kaca saméméhna',
  nextPages: 'Kaca-kaca saterusna',
  pageButton: 'Kaca {page}',
  pageLabel: '',
  pagerInfo: 'Kaca {page} tina {pageCount}',
  pagerInfoUnknown: 'Kaca {page}',
  pagerItems: '({count} item)',
  pageSize: 'Item per kaca',
  allItems: 'Kabéh',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Jalur navigasi',
  ellipsis: 'Pintonkeun jalur nu disumputkeun',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusel',
  slide: 'slide',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} tina ${total}` : `${index} tina ${total}`),
  previous: 'Slide saméméhna',
  next: 'Slide saterusna',
  play: 'Mimitian pintonan slide otomatis',
  pause: 'Eureunkeun pintonan slide otomatis',
  indicators: 'Pilih slide nu rék dipintonkeun',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slide ${index}: ${label}` : `Slide ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bar sisi',
  toggle: 'Buka atawa tutup bar sisi',
  collapse: 'Tilepkeun bar sisi',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Teu wajib',
  invalid: 'Kasalahan',
  completed: 'Réngsé',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Gulung tab ka tukang',
  scrollForward: 'Gulung tab ka hareup',
  moreTabs: 'Tab séjénna',
  close: 'Tutup',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Séjénna',
  scrollBack: 'Gulung ka tukang',
  scrollForward: 'Gulung ka hareup',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ngamuat…',
  loadError: 'Gagal ngamuat',
  retry: 'Coba deui',
  rename: 'Ganti ngaran {label}',
  moved: { '=1': '{label} dipindahkeun', other: '{count} item dipindahkeun' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Utama',
});
