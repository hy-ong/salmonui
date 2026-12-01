// Kuvi (Odia script) text of the @salmonui/navigation families.
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ପେଜ',
  firstPage: 'ପ୍ରଥମ ପେଜ',
  previousPage: 'ପୁର୍ବା ପେଜ',
  nextPage: 'ଆଗାମୀ ପେଜ',
  lastPage: 'ସେସା ପେଜ',
  previousPages: 'ପୁର୍ବା ପେଜ ସବୁ',
  nextPages: 'ଆଗାମୀ ପେଜ ସବୁ',
  pageButton: 'ପେଜ {page}',
  pageLabel: '',
  pagerInfo: 'ପେଜ {page} / {pageCount}',
  pagerInfoUnknown: 'ପେଜ {page}',
  pagerItems: '({count} ଜିନିସ)',
  pageSize: 'ପେଜ ତି ଜିନିସ',
  allItems: 'ସବୁ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ବାଟା ଚିହ୍ନା',
  ellipsis: 'ଲୁକା ବାଟା ଚିହ୍ନା ଦେଖା କିମୁ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ସ୍ଲାଇଡ ପ୍ରଦର୍ସନ',
  slide: 'ସ୍ଲାଇଡ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'ପୁର୍ବା ସ୍ଲାଇଡ',
  next: 'ଆଗାମୀ ସ୍ଲାଇଡ',
  play: 'ନିଜେ ସ୍ଲାଇଡ ପ୍ରଦର୍ସନ ଆରମ୍ଭା କିମୁ',
  pause: 'ନିଜେ ସ୍ଲାଇଡ ପ୍ରଦର୍ସନ ବନ୍ଦ କିମୁ',
  indicators: 'ସ୍ଲାଇଡ ବାଛା କିମୁ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ସ୍ଲାଇଡ ${index}: ${label}` : `ସ୍ଲାଇଡ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ପାର୍ସ୍ୱା ପ୍ଯାନେଲ',
  toggle: 'ପାର୍ସ୍ୱା ପ୍ଯାନେଲ ଖୋଲା ଆଆତେଁ ବନ୍ଦ କିମୁ',
  collapse: 'ପାର୍ସ୍ୱା ପ୍ଯାନେଲ ସଙ୍କୁଚିତ କିମୁ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ଇଚ୍ଛା',
  invalid: 'ଭୁଲ',
  completed: 'ସେସା',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ଟବ ପଛା ସ୍କ୍ରୋଲ କିମୁ',
  scrollForward: 'ଟବ ଆଗା ସ୍କ୍ରୋଲ କିମୁ',
  moreTabs: 'ଅଧିକ ଟବ',
  close: 'ବନ୍ଦ କିମୁ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ଅଧିକ',
  scrollBack: 'ପଛା ସ୍କ୍ରୋଲ କିମୁ',
  scrollForward: 'ଆଗା ସ୍କ୍ରୋଲ କିମୁ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ଲୋଡ ଚାଲୁ…',
  loadError: 'ଲୋଡ ଫେଲ',
  retry: 'ପୁନର ଚେସ୍ଟା କିମୁ',
  rename: 'ନାମ ବଦଲ କିମୁ: {label}',
  moved: { '=1': '{label}: ଘୁଞ୍ଚା ସେସା', other: 'ଘୁଞ୍ଚା ସେସା: {count} ଜିନିସ' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ମୁଖ୍ଯା',
});
