// Santali (Ol Chiki) text of the @salmonui/dropdowns families. Santali plural
// categories are one, two and other; counted nouns do not change.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'ᱚᱨᱡᱚ ᱵᱟᱝ ᱧᱟᱢ ᱮᱱᱟ',
  noData: 'ᱵᱟᱪᱷᱟᱣ ᱵᱟᱹᱱᱩᱜᱼᱟ',
  loading: 'ᱞᱟᱫᱮ ᱠᱟᱱᱟ…',
  loadError: 'ᱟᱨᱡᱤ ᱵᱟᱝ ᱦᱩᱭ ᱫᱟᱲᱮᱭᱮᱱᱟ',
  retry: 'ᱫᱩᱦᱲᱟᱹ ᱪᱮᱥᱴᱟ',
  selectAll: 'ᱡᱚᱛᱚ ᱵᱟᱪᱷᱟᱣ',
  deselectAll: 'ᱡᱚᱛᱚ ᱵᱟᱪᱷᱟᱣ ᱚᱪᱚᱜ',
  clear: 'ᱢᱮᱴᱟᱣ',
  removeValue: (label: string): string => `${label} ᱚᱪᱚᱜ`,
  selectedCount: (count: number): string => `${count} ᱡᱤᱱᱤᱥ ᱵᱟᱪᱷᱟᱣ ᱮᱱᱟ`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'ᱚᱨᱡᱚ ᱵᱟᱹᱱᱩᱜᱼᱟ' : `${count} ᱚᱨᱡᱚ`),
  limitReached: (max: number): string => `ᱵᱟᱪᱷᱟᱣ ᱥᱤᱢᱟᱹ ${max} ᱥᱮᱴᱮᱨ ᱮᱱᱟ`,
  search: 'ᱥᱮᱸᱫᱽᱨᱟ',
  close: 'ᱵᱚᱸᱫᱚ',
  toggle: 'ᱵᱟᱪᱷᱟᱣ ᱩᱫᱩᱜ',
  selectedValues: 'ᱵᱟᱪᱷᱟᱣ ᱟᱠᱟᱱ ᱜᱚᱱᱚᱝ',
  create: (text: string): string => `“${text}” ᱥᱮᱞᱮᱫ`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ᱞᱟᱫᱮ ᱠᱟᱱᱟ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ᱡᱤᱱᱤᱥ ᱵᱟᱹᱱᱩᱜᱼᱟ',
  noResults: 'ᱢᱤᱞᱟᱹᱣ ᱵᱟᱝ ᱧᱟᱢ ᱮᱱᱟ',
  loading: 'ᱞᱟᱫᱮ ᱠᱟᱱᱟ…',
  loadError: 'ᱡᱤᱱᱤᱥ ᱞᱟᱫᱮ ᱵᱟᱝ ᱦᱩᱭ ᱫᱟᱲᱮᱭᱮᱱᱟ',
  retry: 'ᱫᱩᱦᱲᱟᱹ ᱪᱮᱥᱴᱟ',
  searchLabel: 'ᱥᱮᱸᱫᱽᱨᱟ',
  selectAll: 'ᱡᱚᱛᱚ ᱵᱟᱪᱷᱟᱣ',
  resultCount: { zero: 'ᱚᱨᱡᱚ ᱵᱟᱹᱱᱩᱜᱼᱟ', one: '{count} ᱚᱨᱡᱚ', two: '{count} ᱚᱨᱡᱚ', other: '{count} ᱚᱨᱡᱚ' },
  selectionLimit: { one: 'ᱵᱟᱪᱷᱟᱣ ᱥᱤᱢᱟᱹ {max} ᱥᱮᱴᱮᱨ ᱮᱱᱟ', two: 'ᱵᱟᱪᱷᱟᱣ ᱥᱤᱢᱟᱹ {max} ᱥᱮᱴᱮᱨ ᱮᱱᱟ', other: 'ᱵᱟᱪᱷᱟᱣ ᱥᱤᱢᱟᱹ {max} ᱥᱮᱴᱮᱨ ᱮᱱᱟ' },
  moved: { one: '{label}: ᱩᱪᱟᱹᱲ ᱮᱱᱟ, ᱡᱟᱭᱜᱟ {position}/{count}', two: '{label}: ᱩᱪᱟᱹᱲ ᱮᱱᱟ, ᱡᱟᱭᱜᱟ {position}/{count}', other: '{label}: ᱩᱪᱟᱹᱲ ᱮᱱᱟ, ᱡᱟᱭᱜᱟ {position}/{count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ᱥᱟᱞᱦᱟ ᱠᱚ',
  noResults: 'ᱚᱨᱡᱚ ᱵᱟᱹᱱᱩᱜᱼᱟ',
  loading: 'ᱞᱟᱫᱮ ᱠᱟᱱᱟ…',
  loadError: 'ᱥᱟᱞᱦᱟ ᱞᱟᱫᱮ ᱵᱟᱝ ᱦᱩᱭ ᱫᱟᱲᱮᱭᱮᱱᱟ',
});
