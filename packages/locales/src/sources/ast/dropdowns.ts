// Asturian text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nun s’atopó nengún resultáu',
  noData: 'Nun hai opciones',
  loading: 'Cargando…',
  loadError: 'La solicitú falló',
  retry: 'Tentar de nueves',
  selectAll: 'Esbillar too',
  deselectAll: 'Desesbillar too',
  clear: 'Llimpiar',
  removeValue: (label: string): string => `Quitar ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    `${count} ${plural === 'one' ? 'elementu esbilláu' : 'elementos esbillaos'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Nun hai resultaos' : `${count} ${plural === 'one' ? 'resultáu' : 'resultaos'}`,
  limitReached: (max: number): string => `Algamóse la llende d’esbilla (${max})`,
  search: 'Buscar',
  close: 'Zarrar',
  toggle: 'Amosar les opciones',
  selectedValues: 'Valores esbillaos',
  create: (text: string): string => `Amestar «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Cargando…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nun hai elementos',
  noResults: 'Nun s’atopó nenguna coincidencia',
  loading: 'Cargando…',
  loadError: 'Nun se pudieron cargar los elementos',
  retry: 'Tentar de nueves',
  searchLabel: 'Buscar',
  selectAll: 'Esbillar too',
  resultCount: { zero: 'Nun hai resultaos', one: '1 resultáu', other: '{count} resultaos' },
  selectionLimit: 'Algamóse la llende d’esbilla ({max})',
  moved: '{label}: posición nueva {position} de {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suxerencies',
  noResults: 'Nun hai resultaos',
  loading: 'Cargando…',
  loadError: 'Nun se pudieron cargar les suxerencies',
});
