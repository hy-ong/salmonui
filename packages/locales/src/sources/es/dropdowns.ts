// es text of the @salmonui/dropdowns families (see ../es.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'No se encontraron resultados',
  noData: 'No hay opciones',
  loading: 'Cargando…',
  loadError: 'Error en la solicitud',
  retry: 'Reintentar',
  selectAll: 'Seleccionar todo',
  deselectAll: 'Anular toda la selección',
  clear: 'Borrar',
  removeValue: (label: string): string => `Quitar ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    `${count} ${plural === 'one' ? 'elemento seleccionado' : plural === 'many' ? 'de elementos seleccionados' : 'elementos seleccionados'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'No hay resultados' : `${count} ${plural === 'one' ? 'resultado' : plural === 'many' ? 'de resultados' : 'resultados'}`,
  limitReached: (max: number): string => `Límite de selección alcanzado: ${max}`,
  search: 'Buscar',
  close: 'Cerrar',
  toggle: 'Mostrar opciones',
  selectedValues: 'Valores seleccionados',
  create: (text: string): string => `Añadir «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Cargando…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'No hay elementos',
  noResults: 'No se encontraron coincidencias',
  loading: 'Cargando…',
  loadError: 'No se pudieron cargar los elementos',
  retry: 'Reintentar',
  searchLabel: 'Buscar',
  selectAll: 'Seleccionar todo',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'No hay resultados', one: '{count} resultado', many: '{count} de resultados', other: '{count} resultados' }),
  selectionLimit: 'Límite de selección alcanzado: {max}',
  moved: 'Nueva posición: {label}, {position} de {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Sugerencias',
  noResults: 'No hay resultados',
  loading: 'Cargando…',
  loadError: 'No se pudieron cargar las sugerencias',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Disponibles',
  targetList: 'Seleccionados',
  moveToTarget: 'Mover a seleccionados',
  moveToSource: 'Mover a disponibles',
  remove: 'Quitar {label}',
  selectAll: 'Seleccionar todo',
  searchLabel: 'Buscar',
  noData: 'No hay elementos',
  noResults: 'No se encontraron coincidencias',
  previousPage: 'Página anterior',
  nextPage: 'Página siguiente',
});
