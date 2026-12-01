// Swampy Cree (syllabics) text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ᓇᒪ ᑮᑲᐧᕀ ᒥᐢᑲᒥᐤ',
  noData: 'ᓇᒪ ᑮᑲᐧᕀ ᑮᓇᐘᓲᓇᒥᕽ',
  loading: 'ᐯᐦᐅ…',
  loadError: 'ᑲᑫᐧᒋᐦᑫᒧᐏᐣ ᒫᔨᐸᓂᐤ',
  retry: 'ᑮᐦᑖᐧᒼ ᑯᒋᐦᑕ',
  selectAll: 'ᓇᐘᓲᓇ ᑲᐦᑭᓇᐤ',
  deselectAll: 'ᐸᑭᑎᓇ ᑲᐦᑭᓇᐤ',
  clear: 'ᑳᓰᓇ',
  removeValue: (label: string): string => `ᐅᑎᓇ ${label}`,
  selectedCount: (count: number): string => `ᑳᓇᐘᓲᓇᒥᕽ: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'ᓇᒪ ᑮᑲᐧᕀ ᒥᐢᑲᒥᐤ' : `ᑳᒥᐢᑲᒥᕽ: ${count}`),
  limitReached: (max: number): string => `ᐃᐢᑯᕽ ᑳᓇᐘᓲᓇᒥᕽ: ${max}`,
  search: 'ᓇᑐᓂᑫ',
  close: 'ᑭᐸᐦᐊ',
  toggle: 'ᐚᐸᐦᑎᐦᐃᐍ ᑳᓇᐘᓲᓇᒥᕽ',
  selectedValues: 'ᑳᓇᐘᓲᓇᒥᕽ',
  create: (text: string): string => `ᑕᑲᐧᐢᑖ “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ᐯᐦᐅ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ᓇᒪ ᑮᑲᐧᕀ',
  noResults: 'ᓇᒪ ᑮᑲᐧᕀ ᑳᑎᐸᐦᐊᒥᕽ',
  loading: 'ᐯᐦᐅ…',
  loadError: 'ᒨᓇ ᑮᐯᑖᐤ ᑮᑲᐧᔭ',
  retry: 'ᑮᐦᑖᐧᒼ ᑯᒋᐦᑕ',
  searchLabel: 'ᓇᑐᓂᑫ',
  selectAll: 'ᓇᐘᓲᓇ ᑲᐦᑭᓇᐤ',
  resultCount: { zero: 'ᓇᒪ ᑮᑲᐧᕀ ᒥᐢᑲᒥᐤ', one: 'ᑳᒥᐢᑲᒥᕽ: {count}', other: 'ᑳᒥᐢᑲᒥᕽ: {count}' },
  selectionLimit: 'ᐃᐢᑯᕽ ᑳᓇᐘᓲᓇᒥᕽ: {max}',
  moved: '{label} ᐋᐦᑕᐢᑖᐤ, {position} ᐅᐦᒋ {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ᑳᐑᐦᑕᒫᑫᕽ',
  noResults: 'ᓇᒪ ᑮᑲᐧᕀ ᒥᐢᑲᒥᐤ',
  loading: 'ᐯᐦᐅ…',
  loadError: 'ᒨᓇ ᑮᐯᑖᐤ ᑳᐑᐦᑕᒫᑫᕽ',
});
