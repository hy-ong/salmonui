// Catalan text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'No s’ha trobat cap resultat',
  noData: 'No hi ha cap opció',
  loading: 'S’està carregant…',
  loadError: 'La sol·licitud ha fallat',
  retry: 'Torna-ho a provar',
  selectAll: 'Selecciona-ho tot',
  deselectAll: 'Desselecciona-ho tot',
  clear: 'Esborra',
  removeValue: (label: string): string => `Elimina ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'element seleccionat' : plural === 'many' ? 'd’elements seleccionats' : 'elements seleccionats'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Cap resultat' : `${count} ${plural === 'one' ? 'resultat' : plural === 'many' ? 'de resultats' : 'resultats'}`),
  limitReached: (max: number): string => `S’ha arribat al límit de selecció (${max})`,
  search: 'Cerca',
  close: 'Tanca',
  toggle: 'Mostra les opcions',
  selectedValues: 'Valors seleccionats',
  create: (text: string): string => `Afegeix «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'S’està carregant…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'No hi ha cap element',
  noResults: 'No s’ha trobat cap coincidència',
  loading: 'S’està carregant…',
  loadError: 'No s’han pogut carregar els elements',
  retry: 'Torna-ho a provar',
  searchLabel: 'Cerca',
  selectAll: 'Selecciona-ho tot',
  resultCount: { zero: 'Cap resultat', one: '1 resultat', many: '{count} de resultats', other: '{count} resultats' },
  selectionLimit: 'S’ha arribat al límit de selecció ({max})',
  moved: '{label}: nova posició {position} de {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suggeriments',
  noResults: 'Cap resultat',
  loading: 'S’està carregant…',
  loadError: 'No s’han pogut carregar els suggeriments',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Disponibles',
  targetList: 'Seleccionats',
  moveToTarget: 'Mou a seleccionats',
  moveToSource: 'Torna a disponibles',
  remove: 'Elimina {label}',
  selectAll: 'Selecciona-ho tot',
  searchLabel: 'Cerca',
  noData: 'No hi ha cap element',
  noResults: 'No s’ha trobat cap coincidència',
  previousPage: 'Pàgina anterior',
  nextPage: 'Pàgina següent',
});
