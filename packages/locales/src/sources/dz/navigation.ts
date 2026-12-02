// Dzongkha (Tibetan script) text of the @salmonui/navigation families.
// Dzongkha has only the plural category other; counted nouns do not change.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ཤོག་ལེབ་ གྲངས་སྒྲིག',
  firstPage: 'ཤོག་ལེབ་ དང་པམ',
  previousPage: 'ཤོག་ལེབ་ ཧེ་མམ',
  nextPage: 'ཤོག་ལེབ་ ཤུལ་མམ',
  lastPage: 'ཤོག་ལེབ་ མཇུག་མམ',
  previousPages: 'ཤོག་ལེབ་ ཧེ་མམ་ཚུ',
  nextPages: 'ཤོག་ལེབ་ ཤུལ་མམ་ཚུ',
  pageButton: 'ཤོག་ལེབ་ {page}',
  pageLabel: '',
  pagerInfo: 'ཤོག་ལེབ་ {pageCount} ལས་ {page}',
  pagerInfoUnknown: 'ཤོག་ལེབ་ {page}',
  pagerItems: { other: '(རྣམ་གྲངས་ {count})' },
  pageSize: 'ཤོག་ལེབ་རེ་ལུ་ རྣམ་གྲངས',
  allItems: 'ཆ་མཉམ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'བགྲོད་ལམ',
  ellipsis: 'སྦ་ཡོད་པའི་ བགྲོད་ལམ་ སྟོན',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'བཤུད་བརྙན་ འཁོར་ལོ',
  slide: 'བཤུད་བརྙན',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${total} ལས་ ${index}` : `${total} ལས་ ${index}`),
  previous: 'བཤུད་བརྙན་ ཧེ་མམ',
  next: 'བཤུད་བརྙན་ ཤུལ་མམ',
  play: 'བཤུད་བརྙན་ རང་བཞིན་གྱིས་ སྟོན་ནི་ འགོ་བཙུགས',
  pause: 'བཤུད་བརྙན་ རང་བཞིན་གྱིས་ སྟོན་ནི་ བཀག',
  indicators: 'སྟོན་ནིའི་ བཤུད་བརྙན་ གདམ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `བཤུད་བརྙན་ ${index}: ${label}` : `བཤུད་བརྙན་ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ཟུར་ཁྲམ',
  toggle: 'ཟུར་ཁྲམ་ སྟོན/སྦ',
  collapse: 'ཟུར་ཁྲམ་ རྒྱ་བསྡུ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'གདམ་ཁ་ཅན',
  invalid: 'འཛོལ་བ',
  completed: 'ཚར་ཡོདཔ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ཤོག་མཚན་ རྒྱབ་ཁ་ལུ་ བཤུད',
  scrollForward: 'ཤོག་མཚན་ མདུན་ཁ་ལུ་ བཤུད',
  moreTabs: 'ཤོག་མཚན་ ཧེང་བཀལ',
  close: 'ཁ་བསྡམས',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ཧེང་བཀལ',
  scrollBack: 'རྒྱབ་ཁ་ལུ་ བཤུད',
  scrollForward: 'མདུན་ཁ་ལུ་ བཤུད',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ལེན་དོ…',
  loadError: 'ལེན་མ་ཚུགས',
  retry: 'ལོག་རྩོལ་བསྐྱེད',
  rename: '{label} གི་ མིང་ བསྒྱུར',
  moved: { '=1': '{label} སྤོ་ཡི', other: 'རྣམ་གྲངས་ {count} སྤོ་ཡི' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'གཙོ་བོ',
});
