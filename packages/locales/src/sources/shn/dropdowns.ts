// Shan text of the @salmonui/dropdowns families. Shan has no plural forms.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'ႁႃဢမ်ႇႁၼ် ၽွၼ်း',
  noData: 'ဢမ်ႇမီး တၢင်းလိူၵ်ႈ',
  loading: 'တိုၵ်ႉဢဝ်မႃး…',
  loadError: 'ၶေႃႈယွၼ်း ဢမ်ႇလႆႈ',
  retry: 'ၸၢမ်းထႅင်ႈ',
  selectAll: 'လိူၵ်ႈတင်းမူတ်း',
  deselectAll: 'ထွၼ်ၵၢၼ်လိူၵ်ႈ တင်းမူတ်း',
  clear: 'လၢင်ႉပႅတ်ႈ',
  removeValue: (label: string): string => `ထွၼ်ပႅတ်ႈ ${label}`,
  selectedCount: (count: number): string => `လိူၵ်ႈဝႆႉ ${count} ဢၼ်`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'ဢမ်ႇမီး ၽွၼ်း' : `ၽွၼ်း ${count} ဢၼ်`),
  limitReached: (max: number): string => `လိူၵ်ႈလႆႈ ၼမ်သုတ်း ${max} ဢၼ် ထိုင်ယဝ်ႉ`,
  search: 'သွၵ်ႈႁႃ',
  close: 'ပိၵ်ႉ',
  toggle: 'ၼႄ တၢင်းလိူၵ်ႈ',
  selectedValues: 'ၵႃႈ ဢၼ်လိူၵ်ႈဝႆႉ',
  create: (text: string): string => `ထႅမ် “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'တိုၵ်ႉဢဝ်မႃး…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ဢမ်ႇမီး ဢၼ်လႂ်',
  noResults: 'ႁႃဢမ်ႇႁၼ် ဢၼ်မိူၼ်ၵၼ်',
  loading: 'တိုၵ်ႉဢဝ်မႃး…',
  loadError: 'ဢဝ်မႃး ဢမ်ႇလႆႈ',
  retry: 'ၸၢမ်းထႅင်ႈ',
  searchLabel: 'သွၵ်ႈႁႃ',
  selectAll: 'လိူၵ်ႈတင်းမူတ်း',
  resultCount: { zero: 'ဢမ်ႇမီး ၽွၼ်း', other: 'ၽွၼ်း {count} ဢၼ်' },
  selectionLimit: { other: 'လိူၵ်ႈလႆႈ ၼမ်သုတ်း {max} ဢၼ် ထိုင်ယဝ်ႉ' },
  moved: { other: '{label} ၶၢႆႉၵႂႃႇ တီႈ {position} ၼႂ်း {count} ယဝ်ႉ' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ၶေႃႈတၢင်ႈၸႂ်',
  noResults: 'ဢမ်ႇမီး ၽွၼ်း',
  loading: 'တိုၵ်ႉဢဝ်မႃး…',
  loadError: 'ဢဝ်မႃး ၶေႃႈတၢင်ႈၸႂ် ဢမ်ႇလႆႈ',
});
