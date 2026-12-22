// Afrikaans text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Geen resultate gevind nie',
  noData: 'Geen opsies nie',
  loading: 'Laai tans…',
  loadError: 'Versoek het misluk',
  retry: 'Probeer weer',
  selectAll: 'Kies alles',
  deselectAll: 'Ontkies alles',
  clear: 'Vee uit',
  removeValue: (label: string): string => `Verwyder ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'item' : 'items'} gekies`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Geen resultate nie' : `${count} ${plural === 'one' ? 'resultaat' : 'resultate'}`),
  limitReached: (max: number): string => `Keuselimiet van ${max} bereik`,
  search: 'Soek',
  close: 'Maak toe',
  toggle: 'Wys opsies',
  selectedValues: 'Gekose waardes',
  create: (text: string): string => `Voeg “${text}” by`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Laai tans…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Geen items nie',
  noResults: 'Geen passings gevind nie',
  loading: 'Laai tans…',
  loadError: 'Kon nie items laai nie',
  retry: 'Probeer weer',
  searchLabel: 'Soek',
  selectAll: 'Kies alles',
  resultCount: { zero: 'Geen resultate nie', one: '{count} resultaat', other: '{count} resultate' },
  selectionLimit: 'Keuselimiet van {max} bereik',
  moved: '{label} geskuif na posisie {position} van {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Voorstelle',
  noResults: 'Geen resultate nie',
  loading: 'Laai tans…',
  loadError: 'Kon nie voorstelle laai nie',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Beskikbaar',
  targetList: 'Gekies',
  moveToTarget: 'Skuif na gekies',
  moveToSource: 'Skuif terug na beskikbaar',
  remove: 'Verwyder {label}',
  selectAll: 'Kies alles',
  searchLabel: 'Soek',
  noData: 'Geen items nie',
  noResults: 'Geen passings gevind nie',
  previousPage: 'Vorige bladsy',
  nextPage: 'Volgende bladsy',
});
