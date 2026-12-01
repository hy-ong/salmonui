// Sardinian text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nissunu resurtadu agatadu',
  noData: 'Nissuna optzione',
  loading: 'Carrighende…',
  loadError: 'Sa rechesta est faddida',
  retry: 'Torra a proare',
  selectAll: 'Sèbera totu',
  deselectAll: 'Deseletziona totu',
  clear: 'Lìmpia',
  removeValue: (label: string): string => `Boga ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'elementu seberadu' : 'elementos seberados'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Nissunu resurtadu' : `${count} ${plural === 'one' ? 'resurtadu' : 'resurtados'}`),
  limitReached: (max: number): string => `Lìmite de seletzione cròmpidu: ${max}`,
  search: 'Chirca',
  close: 'Serra',
  toggle: 'Mustra sas optziones',
  selectedValues: 'Valores seberados',
  create: (text: string): string => `Agiunghe “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Carrighende…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nissunu elementu',
  noResults: 'Nissuna currispondèntzia agatada',
  loading: 'Carrighende…',
  loadError: 'Non s\'est pòdidu carrigare sos elementos',
  retry: 'Torra a proare',
  searchLabel: 'Chirca',
  selectAll: 'Sèbera totu',
  resultCount: { zero: 'Nissunu resurtadu', one: '{count} resurtadu', other: '{count} resurtados' },
  selectionLimit: 'Lìmite de seletzione cròmpidu: {max}',
  moved: '{label}, positzione noa {position} de {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Cussìgios',
  noResults: 'Nissunu resurtadu',
  loading: 'Carrighende…',
  loadError: 'Non s\'est pòdidu carrigare sos cussìgios',
});
