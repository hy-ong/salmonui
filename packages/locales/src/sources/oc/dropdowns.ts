// Occitan (Languedocien standard) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Cap de resultat trobat',
  noData: 'Cap d’opcion',
  loading: 'Cargament…',
  loadError: 'La requèsta a fracassat',
  retry: 'Tornar ensajar',
  selectAll: 'Seleccionar tot',
  deselectAll: 'Deseleccionar tot',
  clear: 'Escafar',
  removeValue: (label: string): string => `Levar ${label}`,
  selectedCount: (count: number): string => `Elements seleccionats: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Cap de resultat' : `Resultats: ${count}`),
  limitReached: (max: number): string => `Limit de seleccion atench: ${max}`,
  search: 'Recercar',
  close: 'Tampar',
  toggle: 'Afichar las opcions',
  selectedValues: 'Valors seleccionadas',
  create: (text: string): string => `Apondre « ${text} »`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Cargament…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Cap d’element',
  noResults: 'Cap de correspondéncia trobada',
  loading: 'Cargament…',
  loadError: 'Los elements se son pas poguts cargar',
  retry: 'Tornar ensajar',
  searchLabel: 'Recercar',
  selectAll: 'Seleccionar tot',
  resultCount: { zero: 'Cap de resultat', other: 'Resultats: {count}' },
  selectionLimit: 'Limit de seleccion atench: {max}',
  moved: '{label}: desplaçament a la posicion {position} sus {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suggestions',
  noResults: 'Cap de resultat',
  loading: 'Cargament…',
  loadError: 'Las suggestions se son pas pogudas cargar',
});
