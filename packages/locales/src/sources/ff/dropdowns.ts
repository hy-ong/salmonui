// Fula (Latin) text of the @salmonui/dropdowns families. The plural form
// "one" covers 0 and 1, so the counts use the neutral "label: value" form.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Alaa ko heɓaa',
  noData: 'Alaa suɓaaɗe',
  loading: 'Ina loowa…',
  loadError: 'Ɗaɓɓitannde nde roŋkii',
  retry: 'Eto kadi',
  selectAll: 'Suɓo fof',
  deselectAll: 'Ittu suɓaade fof',
  clear: 'Laɓɓin',
  removeValue: (label: string): string => `Ittu ${label}`,
  selectedCount: (count: number): string => `Suɓaama: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Alaa ko heɓaa' : `Heɓaama: ${count}`),
  limitReached: (max: number): string => `Keerol suɓaade yettaama: ${max}`,
  search: 'Yiylo',
  close: 'Uddu',
  toggle: 'Hollu suɓaaɗe',
  selectedValues: 'Kulle suɓaaɗe',
  create: (text: string): string => `Ɓeydu “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ina loowa…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Alaa kulle',
  noResults: 'Alaa ko fottii',
  loading: 'Ina loowa…',
  loadError: 'Loowugol kulle roŋkii',
  retry: 'Eto kadi',
  searchLabel: 'Yiylo',
  selectAll: 'Suɓo fof',
  resultCount: { zero: 'Alaa ko heɓaa', one: 'Heɓaama: {count}', other: 'Heɓaama: {count}' },
  selectionLimit: 'Keerol suɓaade yettaama: {max}',
  moved: '{label} yahraama e nokku {position} e nder {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Miijooji',
  noResults: 'Alaa ko heɓaa',
  loading: 'Ina loowa…',
  loadError: 'Loowugol miijooji roŋkii',
});
