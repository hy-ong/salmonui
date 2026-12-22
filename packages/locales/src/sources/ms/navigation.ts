// ms text of the @salmonui/navigation families (see ../ms.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Penomboran halaman',
  firstPage: 'Halaman pertama',
  previousPage: 'Halaman sebelumnya',
  nextPage: 'Halaman seterusnya',
  lastPage: 'Halaman terakhir',
  previousPages: 'Halaman-halaman sebelumnya',
  nextPages: 'Halaman-halaman seterusnya',
  pageButton: 'Halaman {page}',
  pageLabel: '',
  pagerInfo: 'Halaman {page} daripada {pageCount}',
  pagerInfoUnknown: 'Halaman {page}',
  pagerItems: '({count} item)',
  pageSize: 'Item setiap halaman',
  allItems: 'Semua',
  goToPage: 'Lompat ke halaman',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Laluan navigasi',
  ellipsis: 'Tunjukkan laluan navigasi tersembunyi',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusel',
  slide: 'slaid',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} daripada ${total}` : `${index} daripada ${total}`),
  previous: 'Slaid sebelumnya',
  next: 'Slaid seterusnya',
  play: 'Mulakan main automatik',
  pause: 'Hentikan main automatik',
  indicators: 'Pilih slaid untuk dipaparkan',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slaid ${index}: ${label}` : `Slaid ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bar sisi',
  toggle: 'Kembangkan/runtuhkan bar sisi',
  collapse: 'Runtuhkan bar sisi',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Pilihan',
  invalid: 'Ralat',
  completed: 'Selesai',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Tatal tab ke belakang',
  scrollForward: 'Tatal tab ke hadapan',
  moreTabs: 'Lagi tab',
  close: 'Tutup',
  addTab: 'Tambah tab',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Lagi',
  scrollBack: 'Tatal ke belakang',
  scrollForward: 'Tatal ke hadapan',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Memuatkan…',
  loadError: 'Gagal dimuatkan',
  retry: 'Cuba semula',
  rename: 'Namakan semula {label}',
  moved: { '=1': '{label} dialihkan', other: '{count} item dialihkan' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menu utama',
});
