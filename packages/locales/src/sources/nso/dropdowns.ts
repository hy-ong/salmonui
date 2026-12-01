// Northern Sotho (Sesotho sa Leboa) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Ga go dipoelo tše di hweditšwego',
  noData: 'Ga go dikgetho',
  loading: 'E a laiša…',
  loadError: 'Kgopelo e paletšwe',
  retry: 'Leka gape',
  selectAll: 'Kgetha tšohle',
  deselectAll: 'Tloša dikgetho ka moka',
  clear: 'Hlakola',
  removeValue: (label: string): string => `Tloša: ${label}`,
  selectedCount: (count: number, _plural: Intl.LDMLPluralRule): string => `Tše di kgethilwego: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, _plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Ga go dipoelo' : `Dipoelo: ${count}`),
  limitReached: (max: number): string => `O fihlile moeding wa dikgetho: ${max}`,
  search: 'Nyaka',
  close: 'Tswalela',
  toggle: 'Bontšha dikgetho',
  selectedValues: 'Boleng bjo bo kgethilwego',
  create: (text: string): string => `Oketša “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'E a laiša…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ga go dilo',
  noResults: 'Ga go seo se swanago se hweditšwego',
  loading: 'E a laiša…',
  loadError: 'Go laiša dilo go paletšwe',
  retry: 'Leka gape',
  searchLabel: 'Nyaka',
  selectAll: 'Kgetha tšohle',
  resultCount: 'Dipoelo: {count}',
  selectionLimit: 'O fihlile moeding wa dikgetho: {max}',
  moved: 'E šuthišitšwe: {label}, maemo a {position} go {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Ditšhišinyo',
  noResults: 'Ga go dipoelo',
  loading: 'E a laiša…',
  loadError: 'Ditšhišinyo ga se tša kgona go laišwa',
});
