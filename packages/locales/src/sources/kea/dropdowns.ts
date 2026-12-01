// Kabuverdianu (ALUPEC) text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Ka atxadu nenhun rezultadu',
  noData: 'Ka ten opson',
  loading: 'Ta karga…',
  loadError: 'Pididu falha',
  retry: 'Torna tenta',
  selectAll: 'Skodji tudu',
  deselectAll: 'Tra seleson di tudu',
  clear: 'Linpa',
  removeValue: (label: string): string => `Tra ${label}`,
  selectedCount: (count: number): string => `${count} skodjedu`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Ka ten rezultadu' : `${count} rezultadu`),
  limitReached: (max: number): string => `Limiti di seleson (${max}) sta txigadu`,
  search: 'Buska',
  close: 'Fitxa',
  toggle: 'Mostra opson',
  selectedValues: 'Valor skodjedu',
  create: (text: string): string => `Djunta “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ta karga…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ka ten elementu',
  noResults: 'Ka atxadu nada',
  loading: 'Ta karga…',
  loadError: 'Ka da pa karga elementus',
  retry: 'Torna tenta',
  searchLabel: 'Buska',
  selectAll: 'Skodji tudu',
  resultCount: 'Rezultadu: {count}',
  selectionLimit: 'Limiti di seleson ({max}) sta txigadu',
  moved: '{label} mudadu pa pozison {position} di {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Sujeston',
  noResults: 'Ka ten rezultadu',
  loading: 'Ta karga…',
  loadError: 'Ka da pa karga sujeston',
});
