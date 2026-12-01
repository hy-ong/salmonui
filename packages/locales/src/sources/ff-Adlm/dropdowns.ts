// Pular (Adlam) text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: '𞤀𞤤𞤢𞥄 𞤳𞤮 𞤸𞤫𞤩𞤢𞥄',
  noData: '𞤀𞤤𞤢𞥄 𞤧𞤵𞤩𞤢𞥄𞤯𞤫',
  loading: '𞤋𞤲𞤢 𞤤𞤮𞥅𞤱𞤢…',
  loadError: '𞤍𞤢𞤩𞥆𞤭𞤼𞤢𞤲𞥋𞤣𞤫 𞤲𞥋𞤣𞤫 𞤪𞤮𞤽𞤳𞤭𞥅',
  retry: '𞤉𞤼𞤮 𞤳𞤢𞤣𞤭',
  selectAll: '𞤅𞤵𞤩𞤮 𞤬𞤮𞤬',
  deselectAll: '𞤋𞤼𞥆𞤵 𞤧𞤵𞤩𞤢𞥄𞤣𞤫 𞤬𞤮𞤬',
  clear: '𞤂𞤢𞤩𞥆𞤭𞤲',
  removeValue: (label: string): string => `𞤋𞤼𞥆𞤵 ${label}`,
  selectedCount: (count: number): string => `𞤅𞤵𞤩𞤢𞥄𞤥𞤢: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? '𞤀𞤤𞤢𞥄 𞤳𞤮 𞤸𞤫𞤩𞤢𞥄' : `𞤖𞤫𞤩𞤢𞥄𞤥𞤢: ${count}`),
  limitReached: (max: number): string => `𞤀 𞤴𞤫𞤼𞥆𞤭𞥅 𞤳𞤫𞥅𞤪𞤮𞤤 𞤧𞤵𞤩𞤢𞥄𞤣𞤫: ${max}`,
  search: '𞤒𞤭𞤴𞤤𞤮',
  close: '𞤓𞤣𞥆𞤵',
  toggle: '𞤖𞤮𞤤𞥆𞤵 𞤧𞤵𞤩𞤢𞥄𞤯𞤫',
  selectedValues: '𞤑𞤵𞤤𞥆𞤫 𞤧𞤵𞤩𞤢𞥄𞤯𞤫',
  create: (text: string): string => `𞤇𞤫𞤴𞤣𞤵 “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: '𞤋𞤲𞤢 𞤤𞤮𞥅𞤱𞤢…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: '𞤀𞤤𞤢𞥄 𞤳𞤵𞤤𞥆𞤫',
  noResults: '𞤀𞤤𞤢𞥄 𞤳𞤮 𞤬𞤮𞤼𞥆𞤭𞥅',
  loading: '𞤋𞤲𞤢 𞤤𞤮𞥅𞤱𞤢…',
  loadError: '𞤂𞤮𞥅𞤱𞤵𞤺𞤮𞤤 𞤳𞤵𞤤𞥆𞤫 𞤪𞤮𞤽𞤳𞤭𞥅',
  retry: '𞤉𞤼𞤮 𞤳𞤢𞤣𞤭',
  searchLabel: '𞤒𞤭𞤴𞤤𞤮',
  selectAll: '𞤅𞤵𞤩𞤮 𞤬𞤮𞤬',
  resultCount: { zero: '𞤀𞤤𞤢𞥄 𞤳𞤮 𞤸𞤫𞤩𞤢𞥄', one: '𞤖𞤫𞤩𞤢𞥄𞤥𞤢: {count}', other: '𞤖𞤫𞤩𞤢𞥄𞤥𞤢: {count}' },
  selectionLimit: '𞤀 𞤴𞤫𞤼𞥆𞤭𞥅 𞤳𞤫𞥅𞤪𞤮𞤤 𞤧𞤵𞤩𞤢𞥄𞤣𞤫: {max}',
  moved: '{label} 𞤴𞤢𞤸𞤪𞤢𞥄𞤥𞤢 𞤫 𞤲𞤮𞤳𞥆𞤵 {position} 𞤫 𞤲𞥋𞤣𞤫𞤪 {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: '𞤃𞤭𞥅𞤶𞤮𞥅𞤶𞤭',
  noResults: '𞤀𞤤𞤢𞥄 𞤳𞤮 𞤸𞤫𞤩𞤢𞥄',
  loading: '𞤋𞤲𞤢 𞤤𞤮𞥅𞤱𞤢…',
  loadError: '𞤂𞤮𞥅𞤱𞤵𞤺𞤮𞤤 𞤥𞤭𞥅𞤶𞤮𞥅𞤶𞤭 𞤪𞤮𞤽𞤳𞤭𞥅',
});
