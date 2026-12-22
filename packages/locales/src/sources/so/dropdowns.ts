// Somali text of the @salmonui/dropdowns families. "Shay" (item) and
// "natiijo" (result) keep one form after every number.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Natiijo lama helin',
  noData: 'Xulashooyin ma jiraan',
  loading: 'Waa la soo rarayaa…',
  loadError: 'Codsigii waa fashilmay',
  retry: 'Isku day mar kale',
  selectAll: 'Dooro dhammaan',
  deselectAll: 'Ka saar doorashada dhammaan',
  clear: 'Nadiifi',
  removeValue: (label: string): string => `Ka saar: ${label}`,
  selectedCount: (count: number): string => `${count} shay oo la doortay`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Natiijo ma jirto' : `${count} natiijo`),
  limitReached: (max: number): string => `Waxaa la gaaray xadka doorashada: ${max}`,
  search: 'Raadi',
  close: 'Xir',
  toggle: 'Muuji xulashooyinka',
  selectedValues: 'Qiimayaasha la doortay',
  create: (text: string): string => `Ku dar “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Waa la soo rarayaa…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Waxba kuma jiraan',
  noResults: 'Wax u dhigma lama helin',
  loading: 'Waa la soo rarayaa…',
  loadError: 'Liiska waa la soo rari waayay',
  retry: 'Isku day mar kale',
  searchLabel: 'Raadi',
  selectAll: 'Dooro dhammaan',
  resultCount: { zero: 'Natiijo ma jirto', one: '1 natiijo', other: '{count} natiijo' },
  selectionLimit: 'Waxaa la gaaray xadka doorashada: {max}',
  moved: '{label}: booska cusub waa {position} ee {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Talooyin',
  noResults: 'Natiijo ma jirto',
  loading: 'Waa la soo rarayaa…',
  loadError: 'Talooyinka waa la soo rari waayay',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'La heli karo',
  targetList: 'La doortay',
  moveToTarget: 'U rar kuwa la doortay',
  moveToSource: 'Ku celi kuwa la heli karo',
  remove: 'Ka saar: {label}',
  selectAll: 'Dooro dhammaan',
  searchLabel: 'Raadi',
  noData: 'Waxba kuma jiraan',
  noResults: 'Wax u dhigma lama helin',
  previousPage: 'Bogga ka horreeya',
  nextPage: 'Bogga xiga',
});
