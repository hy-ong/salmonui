// Kikuyu (Gĩkũyũ) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Gũtirĩ maumĩrĩra',
  noData: 'Gũtirĩ mathuuri',
  loading: 'Nĩkũrarehwo…',
  loadError: 'Ihooya nĩrĩaremwo',
  retry: 'Geria rĩngĩ',
  selectAll: 'Thuura ciothe',
  deselectAll: 'Tiga gũthuura ciothe',
  clear: 'Theria',
  removeValue: (label: string): string => `Ruta: ${label}`,
  selectedCount: (count: number): string => `Indo ithuurĩtwo: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Gũtirĩ maumĩrĩra' : `Maumĩrĩra: ${count}`),
  limitReached: (max: number): string => `Mũhaka wa gũthuura nĩ wakinyĩrwo: ${max}`,
  search: 'Caria',
  close: 'Hinga',
  toggle: 'Onania mathuuri',
  selectedValues: 'Mĩigana ĩrĩa ĩthuurĩtwo',
  create: (text: string): string => `Ongerera: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Nĩkũrarehwo…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Gũtirĩ indo',
  noResults: 'Gũtirĩ kĩndũ kĩagwatana',
  loading: 'Nĩkũrarehwo…',
  loadError: 'Gũtiahotekire kũrehe indo',
  retry: 'Geria rĩngĩ',
  searchLabel: 'Caria',
  selectAll: 'Thuura ciothe',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Gũtirĩ maumĩrĩra', other: 'Maumĩrĩra: {count}' }),
  selectionLimit: 'Mũhaka wa gũthuura nĩ wakinyĩrwo: {max}',
  moved: '{label}: handũ {position} harĩ {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Mataaro',
  noResults: 'Gũtirĩ maumĩrĩra',
  loading: 'Nĩkũrarehwo…',
  loadError: 'Gũtiahotekire kũrehe mataaro',
});
