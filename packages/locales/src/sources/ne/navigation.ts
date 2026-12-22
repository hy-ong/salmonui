// Nepali text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'पृष्ठ नेभिगेसन',
  firstPage: 'पहिलो पृष्ठ',
  previousPage: 'अघिल्लो पृष्ठ',
  nextPage: 'अर्को पृष्ठ',
  lastPage: 'अन्तिम पृष्ठ',
  previousPages: 'अघिल्ला पृष्ठहरू',
  nextPages: 'अर्का पृष्ठहरू',
  pageButton: 'पृष्ठ {page}',
  pageLabel: '',
  pagerInfo: 'पृष्ठ {page} / {pageCount}',
  pagerInfoUnknown: 'पृष्ठ {page}',
  pagerItems: '({count} वस्तु)',
  pageSize: 'प्रतिपृष्ठ वस्तु',
  allItems: 'सबै',
  goToPage: 'पृष्ठमा जानुहोस्',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'पृष्ठको पथ',
  ellipsis: 'लुकेका पथहरू देखाउनुहोस्',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'क्यारोसेल',
  slide: 'स्लाइड',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'अघिल्लो स्लाइड',
  next: 'अर्को स्लाइड',
  play: 'स्वचालित स्लाइड सो सुरु गर्नुहोस्',
  pause: 'स्वचालित स्लाइड सो रोक्नुहोस्',
  indicators: 'देखाउने स्लाइड छान्नुहोस्',
  indicator: (index: number, _total: number, label?: string): string => (label ? `स्लाइड ${index}: ${label}` : `स्लाइड ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'साइडबार',
  toggle: 'साइडबार देखाउनुहोस् वा लुकाउनुहोस्',
  collapse: 'साइडबार खुम्च्याउनुहोस्',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ऐच्छिक',
  invalid: 'त्रुटि',
  completed: 'सम्पन्न',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ट्याबहरू पछाडि सार्नुहोस्',
  scrollForward: 'ट्याबहरू अगाडि सार्नुहोस्',
  moreTabs: 'थप ट्याबहरू',
  close: 'बन्द गर्नुहोस्',
  addTab: 'ट्याब थप्नुहोस्',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'थप',
  scrollBack: 'पछाडि सार्नुहोस्',
  scrollForward: 'अगाडि सार्नुहोस्',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'लोड हुँदै छ…',
  loadError: 'लोड गर्न सकिएन',
  retry: 'फेरि प्रयास गर्नुहोस्',
  rename: 'नाम बदल्नुहोस्: {label}',
  moved: { one: 'सारियो: {label}', other: '{count} वस्तु सारियो' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'मुख्य',
});
