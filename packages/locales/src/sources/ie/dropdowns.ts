// Interlingue (Occidental) text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Null resultates trovat',
  noData: 'Null optiones',
  loading: 'Cargante…',
  loadError: 'Li demande ha fallit',
  retry: 'Provar denov',
  selectAll: 'Selecter omnicos',
  deselectAll: 'Deselecter omnicos',
  clear: 'Vacuar',
  removeValue: (label: string): string => `Remover ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'element' : 'elementes'} selectet`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Null resultates' : `${count} ${plural === 'one' ? 'resultate' : 'resultates'}`),
  limitReached: (max: number): string => `Límite de selection de ${max} atinget`,
  search: 'Serchar',
  close: 'Cluder',
  toggle: 'Monstrar optiones',
  selectedValues: 'Selectet valores',
  create: (text: string): string => `Adjunter “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Cargante…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Null elementes',
  noResults: 'Null correspondenties trovat',
  loading: 'Cargante…',
  loadError: 'Li elementes ne posset esser cargat',
  retry: 'Provar denov',
  searchLabel: 'Serchar',
  selectAll: 'Selecter omnicos',
  resultCount: { zero: 'Null resultates', one: '{count} resultate', other: '{count} resultates' },
  selectionLimit: { one: 'Límite de selection de {max} atinget', other: 'Límite de selection de {max} atinget' },
  moved: { one: '{label} movet al position {position} de {count}', other: '{label} movet al position {position} de {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suggestiones',
  noResults: 'Null resultates',
  loading: 'Cargante…',
  loadError: 'Li suggestiones ne posset esser cargat',
});
