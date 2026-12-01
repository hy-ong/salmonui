// Sundanese text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Euweuh hasil nu kapanggih',
  noData: 'Euweuh pilihan',
  loading: 'Ngamuat…',
  loadError: 'Pamundut gagal',
  retry: 'Coba deui',
  selectAll: 'Pilih kabéh',
  deselectAll: 'Bolaykeun kabéh pilihan',
  clear: 'Kosongkeun',
  removeValue: (label: string): string => `Piceun ${label}`,
  selectedCount: (count: number): string => `${count} item dipilih`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Euweuh hasil' : `${count} hasil`),
  limitReached: (max: number): string => `Wates pilihan ${max} geus kahontal`,
  search: 'Paluruh',
  close: 'Tutup',
  toggle: 'Pintonkeun pilihan',
  selectedValues: 'Nilai nu dipilih',
  create: (text: string): string => `Tambahkeun “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ngamuat…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Euweuh item',
  noResults: 'Euweuh nu cocog',
  loading: 'Ngamuat…',
  loadError: 'Item gagal dimuat',
  retry: 'Coba deui',
  searchLabel: 'Paluruh',
  selectAll: 'Pilih kabéh',
  resultCount: { zero: 'Euweuh hasil', other: '{count} hasil' },
  selectionLimit: 'Wates pilihan {max} geus kahontal',
  moved: '{label} dipindahkeun ka posisi {position} tina {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Saran',
  noResults: 'Euweuh hasil',
  loading: 'Ngamuat…',
  loadError: 'Saran teu bisa dimuat',
});
