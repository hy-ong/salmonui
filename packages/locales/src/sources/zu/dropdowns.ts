// Zulu text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// Counts follow a label, so no noun has to agree with the number.
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Ayikho imiphumela etholakele',
  noData: 'Azikho izinketho',
  loading: 'Iyalayisha…',
  loadError: 'Isicelo sehlulekile',
  retry: 'Zama futhi',
  selectAll: 'Khetha konke',
  deselectAll: 'Susa ukukhetha konke',
  clear: 'Sula',
  removeValue: (label: string): string => `Susa: ${label}`,
  selectedCount: (count: number): string => `Okukhethiwe: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Ayikho imiphumela' : `Imiphumela: ${count}`),
  limitReached: (max: number): string => `Ufinyelele umkhawulo wokukhetha: ${max}`,
  search: 'Sesha',
  close: 'Vala',
  toggle: 'Bonisa izinketho',
  selectedValues: 'Amanani akhethiwe',
  create: (text: string): string => `Engeza “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Iyalayisha…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Azikho izinto',
  noResults: 'Akukho okufanayo okutholakele',
  loading: 'Iyalayisha…',
  loadError: 'Yehlulekile ukulayisha izinto',
  retry: 'Zama futhi',
  searchLabel: 'Sesha',
  selectAll: 'Khetha konke',
  resultCount: { zero: 'Ayikho imiphumela', one: '{count} umphumela', other: '{count} imiphumela' },
  selectionLimit: 'Ufinyelele umkhawulo wokukhetha: {max}',
  moved: 'Kuhanjisiwe: {label}, indawo {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Iziphakamiso',
  noResults: 'Ayikho imiphumela',
  loading: 'Iyalayisha…',
  loadError: 'Yehlulekile ukulayisha iziphakamiso',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Okutholakalayo',
  targetList: 'Okukhethiwe',
  moveToTarget: 'Hambisa kokukhethiwe',
  moveToSource: 'Buyisela kokutholakalayo',
  remove: 'Susa: {label}',
  selectAll: 'Khetha konke',
  searchLabel: 'Sesha',
  noData: 'Azikho izinto',
  noResults: 'Akukho okufanayo okutholakele',
  previousPage: 'Ikhasi elidlule',
  nextPage: 'Ikhasi elilandelayo',
});
