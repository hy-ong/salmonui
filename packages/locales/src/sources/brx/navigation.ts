// Bodo text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'बिलाइफोर',
  firstPage: 'गिबि बिलाइ',
  previousPage: 'आगोलनि बिलाइ',
  nextPage: 'उननि बिलाइ',
  lastPage: 'जोबथा बिलाइ',
  previousPages: 'आगोलनि बिलाइफोर',
  nextPages: 'उननि बिलाइफोर',
  pageButton: 'बिलाइ {page}',
  pageLabel: '',
  pagerInfo: 'बिलाइ {page} / {pageCount}',
  pagerInfoUnknown: 'बिलाइ {page}',
  pagerItems: '(मुवा: {count})',
  pageSize: 'बिलाइ फ्रोमबो मुवा',
  allItems: 'गासैबो',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ब्रेडक्राम',
  ellipsis: 'गोपोन ब्रेडक्रामफोर दिन्थि',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'केर’सेल',
  slide: 'स्लाइड',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'आगोलनि स्लाइड',
  next: 'उननि स्लाइड',
  play: 'गावनो सोलायनाय स्लाइड शो जागाय',
  pause: 'गावनो सोलायनाय स्लाइड शो थाद',
  indicators: 'दिन्थिनो स्लाइड सायख',
  indicator: (index: number, _total: number, label?: string): string => (label ? `स्लाइड ${index}: ${label}` : `स्लाइड ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'साइडबार',
  toggle: 'साइडबार दिन्थि एबा गोपोन खालाम',
  collapse: 'साइडबार थुबुर खालाम',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'गोसोनि थाखाय',
  invalid: 'भुल',
  completed: 'जोबबाय',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'टेबफोरखौ उनथिंगा स्क्रल खालाम',
  scrollForward: 'टेबफोरखौ सिगांथिंगा स्क्रल खालाम',
  moreTabs: 'बांसिन टेब',
  close: 'बन्द खालाम',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'बांसिन',
  scrollBack: 'उनथिंगा स्क्रल खालाम',
  scrollForward: 'सिगांथिंगा स्क्रल खालाम',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'लोड जादों…',
  loadError: 'लोड खालामनो हायाखै',
  retry: 'फिन नाजा',
  rename: 'मुं सोलाय: {label}',
  moved: 'होखांजाबाय: {label}',
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'गाहाय',
});
