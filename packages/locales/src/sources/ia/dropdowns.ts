// Interlingua text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nulle resultato trovate',
  noData: 'Nulle optiones',
  loading: 'Cargamento…',
  loadError: 'Le requesta ha fallite',
  retry: 'Reprobar',
  selectAll: 'Seliger toto',
  deselectAll: 'Deseliger toto',
  clear: 'Vacuar',
  removeValue: (label: string): string => `Remover ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    `${count} ${plural === 'one' ? 'elemento seligite' : 'elementos seligite'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Nulle resultatos' : `${count} ${plural === 'one' ? 'resultato' : 'resultatos'}`,
  limitReached: (max: number): string => `Limite de selection attingite (${max})`,
  search: 'Cercar',
  close: 'Clauder',
  toggle: 'Monstrar le optiones',
  selectedValues: 'Valores seligite',
  create: (text: string): string => `Adder “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Cargamento…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nulle elementos',
  noResults: 'Nulle correspondentia trovate',
  loading: 'Cargamento…',
  loadError: 'Impossibile cargar le elementos',
  retry: 'Reprobar',
  searchLabel: 'Cercar',
  selectAll: 'Seliger toto',
  resultCount: { zero: 'Nulle resultatos', one: '1 resultato', other: '{count} resultatos' },
  selectionLimit: 'Limite de selection attingite ({max})',
  moved: '{label}: nove position {position} de {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suggestiones',
  noResults: 'Nulle resultatos',
  loading: 'Cargamento…',
  loadError: 'Impossibile cargar le suggestiones',
});
