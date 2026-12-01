// Kuvi (Odia script) text of the @salmonui/dropdowns families.
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// Counts follow a label, so no noun has to agree with the number.
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ଫଲ ମିଲା ନାଇ',
  noData: 'ବିକଲ୍ପା ନାଇ',
  loading: 'ଲୋଡ ଚାଲୁ…',
  loadError: 'ଅନୁରୋଧ ଫେଲ',
  retry: 'ପୁନର ଚେସ୍ଟା କିମୁ',
  selectAll: 'ସବୁ ବାଛା କିମୁ',
  deselectAll: 'ସବୁ ବାଛା କାଢ଼ା କିମୁ',
  clear: 'ସଫା କିମୁ',
  removeValue: (label: string): string => `କାଢ଼ା କିମୁ: ${label}`,
  selectedCount: (count: number): string => `ବାଛା: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'ଫଲ ନାଇ' : `ଫଲ: ${count}`),
  limitReached: (max: number): string => `ବାଛା ସୀମା ସେସା: ${max}`,
  search: 'ଖୋଜା କିମୁ',
  close: 'ବନ୍ଦ କିମୁ',
  toggle: 'ବିକଲ୍ପା ଦେଖା କିମୁ',
  selectedValues: 'ବାଛା ମୁଲ୍ଯା',
  create: (text: string): string => `ଜୋଡ଼ା କିମୁ: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ଲୋଡ ଚାଲୁ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ଜିନିସ ନାଇ',
  noResults: 'ମିଲନ ମିଲା ନାଇ',
  loading: 'ଲୋଡ ଚାଲୁ…',
  loadError: 'ଜିନିସ ଲୋଡ ଫେଲ',
  retry: 'ପୁନର ଚେସ୍ଟା କିମୁ',
  searchLabel: 'ଖୋଜା କିମୁ',
  selectAll: 'ସବୁ ବାଛା କିମୁ',
  resultCount: { zero: 'ଫଲ ନାଇ', other: 'ଫଲ: {count}' },
  selectionLimit: 'ବାଛା ସୀମା ସେସା: {max}',
  moved: '{label}: ଘୁଞ୍ଚା ସେସା, ସ୍ଥାନ {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ପରାମର୍ସା',
  noResults: 'ଫଲ ନାଇ',
  loading: 'ଲୋଡ ଚାଲୁ…',
  loadError: 'ପରାମର୍ସା ଲୋଡ ଫେଲ',
});
