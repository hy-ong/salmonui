// Northern Kurdish (Kurmanji) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// Nouns stay singular after numbers; the verb agrees with the count.
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Tu encam nehatin dîtin',
  noData: 'Tu vebijark tune',
  loading: 'Tê barkirin…',
  loadError: 'Daxwaz bi ser neket',
  retry: 'Dîsa biceribîne',
  selectAll: 'Hemûyan hilbijêre',
  deselectAll: 'Hilbijartina hemûyan rake',
  clear: 'Paqij bike',
  removeValue: (label: string): string => `Rake: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} hêman ${plural === 'one' ? 'hat' : 'hatin'} hilbijartin`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Tu encam tune' : `${count} encam`),
  limitReached: (max: number): string => `Sînorê hilbijartinê gihîşt: ${max}`,
  search: 'Bigere',
  close: 'Bigire',
  toggle: 'Vebijarkan nîşan bide',
  selectedValues: 'Nirxên hilbijartî',
  create: (text: string): string => `Zêde bike: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Tê barkirin…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Tu hêman tune',
  noResults: 'Tu lihevhatin nehatin dîtin',
  loading: 'Tê barkirin…',
  loadError: 'Hêman nehatin barkirin',
  retry: 'Dîsa biceribîne',
  searchLabel: 'Bigere',
  selectAll: 'Hemûyan hilbijêre',
  resultCount: { zero: 'Tu encam tune', one: '1 encam', other: '{count} encam' },
  selectionLimit: { one: 'Sînorê hilbijartinê gihîşt: {max}', other: 'Sînorê hilbijartinê gihîşt: {max}' },
  moved: { one: '{label} bo cihê {position} ji {count} hat livandin', other: '{label} bo cihê {position} ji {count} hat livandin' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Pêşniyar',
  noResults: 'Tu encam tune',
  loading: 'Tê barkirin…',
  loadError: 'Pêşniyar nehatin barkirin',
});
