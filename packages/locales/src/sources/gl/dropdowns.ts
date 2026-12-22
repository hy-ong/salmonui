// Galician text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Non se atopou ningún resultado',
  noData: 'Non hai opcións',
  loading: 'Cargando…',
  loadError: 'Produciuse un erro na solicitude',
  retry: 'Tentar de novo',
  selectAll: 'Seleccionar todo',
  deselectAll: 'Anular a selección',
  clear: 'Borrar',
  removeValue: (label: string): string => `Quitar ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    `${count} ${plural === 'one' ? 'elemento seleccionado' : plural === 'many' ? 'de elementos seleccionados' : 'elementos seleccionados'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Ningún resultado' : `${count} ${plural === 'one' ? 'resultado' : plural === 'many' ? 'de resultados' : 'resultados'}`,
  limitReached: (max: number): string => `Alcanzouse o límite de selección (${max})`,
  search: 'Buscar',
  close: 'Pechar',
  toggle: 'Mostrar as opcións',
  selectedValues: 'Valores seleccionados',
  create: (text: string): string => `Engadir “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Cargando…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Non hai elementos',
  noResults: 'Non se atopou ningunha coincidencia',
  loading: 'Cargando…',
  loadError: 'Non se puideron cargar os elementos',
  retry: 'Tentar de novo',
  searchLabel: 'Buscar',
  selectAll: 'Seleccionar todo',
  resultCount: { zero: 'Ningún resultado', one: '1 resultado', many: '{count} de resultados', other: '{count} resultados' },
  selectionLimit: 'Alcanzouse o límite de selección ({max})',
  moved: '{label}: nova posición {position} de {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suxestións',
  noResults: 'Ningún resultado',
  loading: 'Cargando…',
  loadError: 'Non se puideron cargar as suxestións',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Dispoñibles',
  targetList: 'Seleccionados',
  moveToTarget: 'Mover a seleccionados',
  moveToSource: 'Mover a dispoñibles',
  remove: 'Quitar {label}',
  selectAll: 'Seleccionar todo',
  searchLabel: 'Buscar',
  noData: 'Non hai elementos',
  noResults: 'Non se atopou ningunha coincidencia',
  previousPage: 'Páxina anterior',
  nextPage: 'Páxina seguinte',
});
