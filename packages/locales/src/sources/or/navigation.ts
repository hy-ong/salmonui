// Odia text of the @salmonui/navigation families. Nouns do not change after a
// number, so most counted texts are one string.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ପୃଷ୍ଠା ନେଭିଗେସନ୍',
  firstPage: 'ପ୍ରଥମ ପୃଷ୍ଠା',
  previousPage: 'ପୂର୍ବ ପୃଷ୍ଠା',
  nextPage: 'ପରବର୍ତ୍ତୀ ପୃଷ୍ଠା',
  lastPage: 'ଶେଷ ପୃଷ୍ଠା',
  previousPages: 'ପୂର୍ବ ପୃଷ୍ଠାଗୁଡ଼ିକ',
  nextPages: 'ପରବର୍ତ୍ତୀ ପୃଷ୍ଠାଗୁଡ଼ିକ',
  pageButton: 'ପୃଷ୍ଠା {page}',
  pageLabel: '',
  pagerInfo: '{pageCount}ଟି ପୃଷ୍ଠା ମଧ୍ୟରୁ {page}',
  pagerInfoUnknown: 'ପୃଷ୍ଠା {page}',
  pagerItems: '({count}ଟି ଆଇଟମ୍)',
  pageSize: 'ପ୍ରତି ପୃଷ୍ଠାରେ ଆଇଟମ୍',
  allItems: 'ସମସ୍ତ',
  goToPage: 'ପୃଷ୍ଠାକୁ ଯାଆନ୍ତୁ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ବ୍ରେଡକ୍ରମ୍ବ',
  ellipsis: 'ଲୁଚି ରହିଥିବା ବ୍ରେଡକ୍ରମ୍ବ ଦେଖାନ୍ତୁ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'କ୍ୟାରୋସେଲ୍',
  slide: 'ସ୍ଲାଇଡ୍',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${total} ମଧ୍ୟରୁ ${index}` : `${total} ମଧ୍ୟରୁ ${index}`),
  previous: 'ପୂର୍ବ ସ୍ଲାଇଡ୍',
  next: 'ପରବର୍ତ୍ତୀ ସ୍ଲାଇଡ୍',
  play: 'ସ୍ୱୟଂଚାଳିତ ସ୍ଲାଇଡ୍ ସୋ ଆରମ୍ଭ କରନ୍ତୁ',
  pause: 'ସ୍ୱୟଂଚାଳିତ ସ୍ଲାଇଡ୍ ସୋ ବନ୍ଦ କରନ୍ତୁ',
  indicators: 'ଦେଖାଇବାକୁ ଥିବା ସ୍ଲାଇଡ୍ ବାଛନ୍ତୁ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ସ୍ଲାଇଡ୍ ${index}: ${label}` : `ସ୍ଲାଇଡ୍ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ସାଇଡବାର୍',
  toggle: 'ସାଇଡବାର୍ ଦେଖାନ୍ତୁ କିମ୍ବା ଲୁଚାନ୍ତୁ',
  collapse: 'ସାଇଡବାର୍ ସଙ୍କୁଚିତ କରନ୍ତୁ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ଇଚ୍ଛାଧୀନ',
  invalid: 'ତ୍ରୁଟି',
  completed: 'ସମ୍ପୂର୍ଣ୍ଣ ହୋଇଛି',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ଟ୍ୟାବଗୁଡ଼ିକୁ ପଛକୁ ସ୍କ୍ରୋଲ୍ କରନ୍ତୁ',
  scrollForward: 'ଟ୍ୟାବଗୁଡ଼ିକୁ ଆଗକୁ ସ୍କ୍ରୋଲ୍ କରନ୍ତୁ',
  moreTabs: 'ଅଧିକ ଟ୍ୟାବ୍',
  close: 'ବନ୍ଦ କରନ୍ତୁ',
  addTab: 'ଟ୍ୟାବ୍ ଯୋଡ଼ନ୍ତୁ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ଅଧିକ',
  scrollBack: 'ପଛକୁ ସ୍କ୍ରୋଲ୍ କରନ୍ତୁ',
  scrollForward: 'ଆଗକୁ ସ୍କ୍ରୋଲ୍ କରନ୍ତୁ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ଲୋଡ୍ ହେଉଛି…',
  loadError: 'ଲୋଡ୍ କରିହେଲା ନାହିଁ',
  retry: 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ',
  rename: 'ନାମ ବଦଳାନ୍ତୁ: {label}',
  moved: { one: 'ଘୁଞ୍ଚାଯାଇଛି: {label}', other: '{count}ଟି ଆଇଟମ୍ ଘୁଞ୍ଚାଯାଇଛି' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ମୁଖ୍ୟ ମେନୁ',
});
