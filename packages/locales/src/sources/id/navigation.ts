// id text of the @salmonui/navigation families (see ../id.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginasi',
  firstPage: 'Halaman pertama',
  previousPage: 'Halaman sebelumnya',
  nextPage: 'Halaman berikutnya',
  lastPage: 'Halaman terakhir',
  previousPages: 'Beberapa halaman sebelumnya',
  nextPages: 'Beberapa halaman berikutnya',
  pageButton: 'Halaman {page}',
  pageLabel: '',
  pagerInfo: 'Halaman {page} dari {pageCount}',
  pagerInfoUnknown: 'Halaman {page}',
  pagerItems: '({count} item)',
  pageSize: 'Item per halaman',
  allItems: 'Semua',
  goToPage: 'Lompat ke halaman',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Jalur navigasi',
  ellipsis: 'Tampilkan jalur navigasi tersembunyi',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'korsel',
  slide: 'slide',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} dari ${total}` : `${index} dari ${total}`),
  previous: 'Slide sebelumnya',
  next: 'Slide berikutnya',
  play: 'Mulai putar otomatis',
  pause: 'Hentikan putar otomatis',
  indicators: 'Pilih slide yang akan ditampilkan',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slide ${index}: ${label}` : `Slide ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bilah samping',
  toggle: 'Bentangkan/ciutkan bilah samping',
  collapse: 'Ciutkan bilah samping',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opsional',
  invalid: 'Kesalahan',
  completed: 'Selesai',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Gulir tab mundur',
  scrollForward: 'Gulir tab maju',
  moreTabs: 'Tab lainnya',
  close: 'Tutup',
  addTab: 'Tambah tab',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Lainnya',
  scrollBack: 'Gulir mundur',
  scrollForward: 'Gulir maju',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Memuat…',
  loadError: 'Gagal memuat',
  retry: 'Coba lagi',
  rename: 'Ganti nama {label}',
  moved: { '=1': '{label} dipindahkan', other: '{count} item dipindahkan' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menu utama',
});
