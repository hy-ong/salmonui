// cs text of the @salmonui/dropdowns families (see ../cs.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// The counts follow a label, so they need no plural forms.
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Nebyly nalezeny žádné výsledky',
  noData: 'Žádné možnosti',
  loading: 'Načítání…',
  loadError: 'Požadavek se nezdařil',
  retry: 'Zkusit znovu',
  selectAll: 'Vybrat vše',
  deselectAll: 'Zrušit výběr všech',
  clear: 'Vymazat',
  removeValue: (label: string): string => `Odebrat: ${label}`,
  selectedCount: (count: number): string => `Vybráno: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Žádné výsledky' : `Počet výsledků: ${count}`),
  limitReached: (max: number): string => `Dosažen limit výběru: ${max}`,
  search: 'Hledat',
  close: 'Zavřít',
  toggle: 'Zobrazit možnosti',
  selectedValues: 'Vybrané hodnoty',
  create: (text: string): string => `Přidat „${text}“`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Načítání…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Žádné položky',
  noResults: 'Nebyly nalezeny žádné shody',
  loading: 'Načítání…',
  loadError: 'Položky se nepodařilo načíst',
  retry: 'Zkusit znovu',
  searchLabel: 'Hledat',
  selectAll: 'Vybrat vše',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Žádné výsledky', one: '{count} výsledek', few: '{count} výsledky', other: '{count} výsledků' }),
  selectionLimit: 'Dosažen limit výběru: {max}',
  moved: 'Přesunuto: {label}. Pozice {position} z {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Návrhy',
  noResults: 'Žádné výsledky',
  loading: 'Načítání…',
  loadError: 'Návrhy se nepodařilo načíst',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Dostupné',
  targetList: 'Vybrané',
  moveToTarget: 'Přesunout do vybraných',
  moveToSource: 'Vrátit do dostupných',
  remove: 'Odebrat: {label}',
  selectAll: 'Vybrat vše',
  searchLabel: 'Hledat',
  noData: 'Žádné položky',
  noResults: 'Nebyly nalezeny žádné shody',
  previousPage: 'Předchozí stránka',
  nextPage: 'Další stránka',
});
