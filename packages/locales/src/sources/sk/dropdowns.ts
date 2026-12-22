// Slovak text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nenašli sa žiadne výsledky',
  noData: 'Žiadne možnosti',
  loading: 'Načítava sa…',
  loadError: 'Požiadavka zlyhala',
  retry: 'Skúsiť znova',
  selectAll: 'Vybrať všetko',
  deselectAll: 'Zrušiť výber všetkého',
  clear: 'Vymazať',
  removeValue: (label: string): string => `Odstrániť: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    plural === 'one' ? `Vybraná ${count} položka` : plural === 'few' ? `Vybrané ${count} položky` : `Vybraných ${count} položiek`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Žiadne výsledky' : `${count} ${plural === 'one' ? 'výsledok' : plural === 'few' ? 'výsledky' : 'výsledkov'}`,
  limitReached: (max: number): string => `Dosiahnutý limit výberu: ${max}`,
  search: 'Hľadať',
  close: 'Zavrieť',
  toggle: 'Zobraziť možnosti',
  selectedValues: 'Vybrané hodnoty',
  create: (text: string): string => `Pridať „${text}“`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Načítava sa…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Žiadne položky',
  noResults: 'Nenašli sa žiadne zhody',
  loading: 'Načítava sa…',
  loadError: 'Položky sa nepodarilo načítať',
  retry: 'Skúsiť znova',
  searchLabel: 'Hľadať',
  selectAll: 'Vybrať všetko',
  resultCount: { zero: 'Žiadne výsledky', one: '{count} výsledok', few: '{count} výsledky', other: '{count} výsledkov' },
  selectionLimit: 'Dosiahnutý limit výberu: {max}',
  moved: '{label}: nová pozícia {position} z {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Návrhy',
  noResults: 'Žiadne výsledky',
  loading: 'Načítava sa…',
  loadError: 'Návrhy sa nepodarilo načítať',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Dostupné',
  targetList: 'Vybrané',
  moveToTarget: 'Presunúť do vybraných',
  moveToSource: 'Vrátiť do dostupných',
  remove: 'Odstrániť: {label}',
  selectAll: 'Vybrať všetko',
  searchLabel: 'Hľadať',
  noData: 'Žiadne položky',
  noResults: 'Nenašli sa žiadne zhody',
  previousPage: 'Predchádzajúca strana',
  nextPage: 'Nasledujúca strana',
});
