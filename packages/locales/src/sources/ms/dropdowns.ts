// ms text of the @salmonui/dropdowns families (see ../ms.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Tiada hasil ditemui',
  noData: 'Tiada pilihan',
  loading: 'Memuatkan…',
  loadError: 'Permintaan gagal',
  retry: 'Cuba semula',
  selectAll: 'Pilih semua',
  deselectAll: 'Nyahpilih semua',
  clear: 'Kosongkan',
  removeValue: (label: string): string => `Alih keluar ${label}`,
  selectedCount: (count: number): string => `${count} item dipilih`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Tiada hasil' : `${count} hasil`),
  limitReached: (max: number): string => `Had pilihan ${max} item telah dicapai`,
  search: 'Cari',
  close: 'Tutup',
  toggle: 'Tunjukkan pilihan',
  selectedValues: 'Nilai yang dipilih',
  create: (text: string): string => `Tambah “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Memuatkan…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Tiada item',
  noResults: 'Tiada padanan ditemui',
  loading: 'Memuatkan…',
  loadError: 'Item tidak dapat dimuatkan',
  retry: 'Cuba semula',
  searchLabel: 'Cari',
  selectAll: 'Pilih semua',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Tiada hasil', other: '{count} hasil' }),
  selectionLimit: 'Had pilihan {max} item telah dicapai',
  moved: '{label} dialihkan ke kedudukan {position} daripada {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Cadangan',
  noResults: 'Tiada hasil',
  loading: 'Memuatkan…',
  loadError: 'Cadangan tidak dapat dimuatkan',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Tersedia',
  targetList: 'Dipilih',
  moveToTarget: 'Alih ke yang dipilih',
  moveToSource: 'Alih ke yang tersedia',
  remove: 'Alih keluar {label}',
  selectAll: 'Pilih semua',
  searchLabel: 'Cari',
  noData: 'Tiada item',
  noResults: 'Tiada padanan ditemui',
  previousPage: 'Halaman sebelumnya',
  nextPage: 'Halaman seterusnya',
});
