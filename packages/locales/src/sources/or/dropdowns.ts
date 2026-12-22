// Odia text of the @salmonui/dropdowns families. Nouns do not change after a
// number, so counted texts are one string.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'କୌଣସି ଫଳାଫଳ ମିଳିଲା ନାହିଁ',
  noData: 'କୌଣସି ବିକଳ୍ପ ନାହିଁ',
  loading: 'ଲୋଡ୍ ହେଉଛି…',
  loadError: 'ଅନୁରୋଧ ବିଫଳ ହେଲା',
  retry: 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ',
  selectAll: 'ସମସ୍ତ ବାଛନ୍ତୁ',
  deselectAll: 'ସମସ୍ତ ଚୟନ ହଟାନ୍ତୁ',
  clear: 'ଖାଲି କରନ୍ତୁ',
  removeValue: (label: string): string => `ହଟାନ୍ତୁ: ${label}`,
  selectedCount: (count: number): string => `${count}ଟି ଆଇଟମ୍ ବଛାଯାଇଛି`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'କୌଣସି ଫଳାଫଳ ନାହିଁ' : `${count}ଟି ଫଳାଫଳ`),
  limitReached: (max: number): string => `ଅତି ବେଶୀରେ ${max}ଟି ବାଛିହେବ; ସୀମା ପହଞ୍ଚିଗଲା`,
  search: 'ଖୋଜନ୍ତୁ',
  close: 'ବନ୍ଦ କରନ୍ତୁ',
  toggle: 'ବିକଳ୍ପ ଦେଖାନ୍ତୁ',
  selectedValues: 'ବଛାଯାଇଥିବା ମୂଲ୍ୟ',
  create: (text: string): string => `“${text}” ଯୋଡ଼ନ୍ତୁ`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ଲୋଡ୍ ହେଉଛି…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'କୌଣସି ଆଇଟମ୍ ନାହିଁ',
  noResults: 'କୌଣସି ମେଳ ମିଳିଲା ନାହିଁ',
  loading: 'ଲୋଡ୍ ହେଉଛି…',
  loadError: 'ଆଇଟମ୍ ଲୋଡ୍ କରିହେଲା ନାହିଁ',
  retry: 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ',
  searchLabel: 'ଖୋଜନ୍ତୁ',
  selectAll: 'ସମସ୍ତ ବାଛନ୍ତୁ',
  resultCount: { zero: 'କୌଣସି ଫଳାଫଳ ନାହିଁ', one: '{count}ଟି ଫଳାଫଳ', other: '{count}ଟି ଫଳାଫଳ' },
  selectionLimit: 'ଅତି ବେଶୀରେ {max}ଟି ବାଛିହେବ; ସୀମା ପହଞ୍ଚିଗଲା',
  moved: 'ଘୁଞ୍ଚାଯାଇଛି: {label}, {count}ଟି ସ୍ଥାନ ମଧ୍ୟରୁ {position}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ପରାମର୍ଶ',
  noResults: 'କୌଣସି ଫଳାଫଳ ନାହିଁ',
  loading: 'ଲୋଡ୍ ହେଉଛି…',
  loadError: 'ପରାମର୍ଶ ଲୋଡ୍ କରିହେଲା ନାହିଁ',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'ଉପଲବ୍ଧ',
  targetList: 'ବଛାଯାଇଥିବା',
  moveToTarget: 'ବଛାଯାଇଥିବାକୁ ନିଅନ୍ତୁ',
  moveToSource: 'ଉପଲବ୍ଧକୁ ଫେରାନ୍ତୁ',
  remove: 'ହଟାନ୍ତୁ: {label}',
  selectAll: 'ସମସ୍ତ ବାଛନ୍ତୁ',
  searchLabel: 'ଖୋଜନ୍ତୁ',
  noData: 'କୌଣସି ଆଇଟମ୍ ନାହିଁ',
  noResults: 'କୌଣସି ମେଳ ମିଳିଲା ନାହିଁ',
  previousPage: 'ପୂର୍ବ ପୃଷ୍ଠା',
  nextPage: 'ପରବର୍ତ୍ତୀ ପୃଷ୍ଠା',
});
