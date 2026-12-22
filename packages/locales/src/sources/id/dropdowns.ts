// id text of the @salmonui/dropdowns families (see ../id.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Hasil tidak ditemukan',
  noData: 'Tidak ada pilihan',
  loading: 'Memuat…',
  loadError: 'Permintaan gagal',
  retry: 'Coba lagi',
  selectAll: 'Pilih semua',
  deselectAll: 'Batalkan semua pilihan',
  clear: 'Bersihkan',
  removeValue: (label: string): string => `Keluarkan ${label}`,
  selectedCount: (count: number): string => `${count} item dipilih`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Tidak ada hasil' : `${count} hasil`),
  limitReached: (max: number): string => `Batas pilihan ${max} item telah tercapai`,
  search: 'Cari',
  close: 'Tutup',
  toggle: 'Tampilkan pilihan',
  selectedValues: 'Nilai yang dipilih',
  create: (text: string): string => `Tambah “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Memuat…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Tidak ada item',
  noResults: 'Tidak ada yang cocok',
  loading: 'Memuat…',
  loadError: 'Item tidak dapat dimuat',
  retry: 'Coba lagi',
  searchLabel: 'Cari',
  selectAll: 'Pilih semua',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Tidak ada hasil', other: '{count} hasil' }),
  selectionLimit: 'Batas pilihan {max} item telah tercapai',
  moved: '{label} dipindahkan ke posisi {position} dari {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Saran',
  noResults: 'Tidak ada hasil',
  loading: 'Memuat…',
  loadError: 'Saran tidak dapat dimuat',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Tersedia',
  targetList: 'Dipilih',
  moveToTarget: 'Pindahkan ke yang dipilih',
  moveToSource: 'Pindahkan ke yang tersedia',
  remove: 'Keluarkan {label}',
  selectAll: 'Pilih semua',
  searchLabel: 'Cari',
  noData: 'Tidak ada item',
  noResults: 'Tidak ada yang cocok',
  previousPage: 'Halaman sebelumnya',
  nextPage: 'Halaman berikutnya',
});
