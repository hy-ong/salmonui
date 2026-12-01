// Nuosu (Liangshan Yi) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ꏦꇨꀋꐥ',
  noData: 'ꑦꑣꀋꐥ',
  loading: 'ꊐꐥ…',
  loadError: 'ꏾꐎꏂꀪ',
  retry: 'ꊖꃅ',
  selectAll: 'ꐮꐊꌋ',
  deselectAll: 'ꐮꐊꌋꄝ',
  clear: 'ꁦꎴ',
  removeValue: (label: string): string => `${label} ꎭꍲ`,
  selectedCount: (count: number): string => `ꌋꐥ：${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'ꏦꇨꀋꐥ' : `ꏦꇨ：${count}`),
  limitReached: (max: number): string => `ꍝꄌ ${max} ꌋ，ꐛ`,
  search: 'ꎹ',
  close: 'ꇴꀘ',
  toggle: 'ꑦꑣꑣꏂ',
  selectedValues: 'ꌋꐥꍝ',
  create: (text: string): string => `“${text}” ꊠꏦ`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ꊐꐥ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ꑣꀋꐥ',
  noResults: 'ꏦꇨꀋꐥ',
  loading: 'ꊐꐥ…',
  loadError: 'ꑣꊐꏂꀪ',
  retry: 'ꊖꃅ',
  searchLabel: 'ꎹ',
  selectAll: 'ꐮꐊꌋ',
  resultCount: { zero: 'ꏦꇨꀋꐥ', other: 'ꏦꇨ：{count}' },
  selectionLimit: 'ꍝꄌ {max} ꌋ，ꐛ',
  moved: '{label} ꄌꑟ：{position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ꏦꑳ',
  noResults: 'ꏦꇨꀋꐥ',
  loading: 'ꊐꐥ…',
  loadError: 'ꏦꑳꊐꏂꀪ',
});
