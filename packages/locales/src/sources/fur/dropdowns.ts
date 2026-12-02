// Friulian text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nissun risultât cjatât',
  noData: 'Nissune opzion',
  loading: 'Daûr a cjariâ…',
  loadError: 'La domande e je falide',
  retry: 'Torne prove',
  selectAll: 'Selezione dut',
  deselectAll: 'Deselezione dut',
  clear: 'Nete',
  removeValue: (label: string): string => `Gjave ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `${count} element selezionât` : `${count} elements selezionâts`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Nissun risultât' : plural === 'one' ? `${count} risultât` : `${count} risultâts`),
  limitReached: (max: number): string => `Limit di selezion rivât: ${max}`,
  search: 'Cîr',
  close: 'Siere',
  toggle: 'Mostre lis opzions',
  selectedValues: 'Valôrs selezionâts',
  create: (text: string): string => `Zonte “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Daûr a cjariâ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nissun element',
  noResults: 'Nissune corispondence cjatade',
  loading: 'Daûr a cjariâ…',
  loadError: 'Impussibil cjariâ i elements',
  retry: 'Torne prove',
  searchLabel: 'Cîr',
  selectAll: 'Selezione dut',
  resultCount: { zero: 'Nissun risultât', one: '1 risultât', other: '{count} risultâts' },
  selectionLimit: { one: 'Limit di selezion rivât: {max}', other: 'Limit di selezion rivât: {max}' },
  moved: { one: '{label}: gnove posizion {position} di {count}', other: '{label}: gnove posizion {position} di {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Sugjeriments',
  noResults: 'Nissun risultât',
  loading: 'Daûr a cjariâ…',
  loadError: 'Impussibil cjariâ i sugjeriments',
});
