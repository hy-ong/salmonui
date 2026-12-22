// Javanese (ngoko, Latin script) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Ora ana asil sing ketemu',
  noData: 'Ora ana opsi',
  loading: 'Lagi ngemot…',
  loadError: 'Panjaluk gagal',
  retry: 'Coba maneh',
  selectAll: 'Pilih kabeh',
  deselectAll: 'Batal milih kabeh',
  clear: 'Kothongake',
  removeValue: (label: string): string => `Copot ${label}`,
  selectedCount: (count: number): string => `${count} item dipilih`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Ora ana asil' : `${count} asil`),
  limitReached: (max: number): string => `Wis tekan wates pilihan: ${max}`,
  search: 'Golek',
  close: 'Tutup',
  toggle: 'Tuduhake opsi',
  selectedValues: 'Nilai sing dipilih',
  create: (text: string): string => `Tambah “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Lagi ngemot…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ora ana item',
  noResults: 'Ora ana sing cocog',
  loading: 'Lagi ngemot…',
  loadError: 'Gagal ngemot item',
  retry: 'Coba maneh',
  searchLabel: 'Golek',
  selectAll: 'Pilih kabeh',
  resultCount: '{count} asil',
  selectionLimit: 'Wis tekan wates pilihan: {max}',
  moved: '{label} dipindhah menyang posisi {position} saka {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Saran',
  noResults: 'Ora ana asil',
  loading: 'Lagi ngemot…',
  loadError: 'Saran ora bisa dimot',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Kasedhiya',
  targetList: 'Dipilih',
  moveToTarget: 'Pindhah menyang sing dipilih',
  moveToSource: 'Balekake menyang sing kasedhiya',
  remove: 'Copot {label}',
  selectAll: 'Pilih kabeh',
  searchLabel: 'Golek',
  noData: 'Ora ana item',
  noResults: 'Ora ana sing cocog',
  previousPage: 'Kaca sadurunge',
  nextPage: 'Kaca sabanjure',
});
