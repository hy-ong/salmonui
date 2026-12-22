// Konkani (Devanagari) text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'पानां',
  firstPage: 'पयलें पान',
  previousPage: 'फाटलें पान',
  nextPage: 'फुडलें पान',
  lastPage: 'निमाणें पान',
  previousPages: 'फाटलीं पानां',
  nextPages: 'फुडलीं पानां',
  pageButton: 'पान {page}',
  pageLabel: '',
  pagerInfo: 'पान {page}, वट्ट {pageCount}',
  pagerInfoUnknown: 'पान {page}',
  pagerItems: { one: '({count} घटक)', other: '({count} घटक)' },
  pageSize: 'दर पानाचेर घटक',
  allItems: 'सगळे',
  goToPage: 'पानाचेर वचात',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'पानाचो मार्ग',
  ellipsis: 'मार्गाचे लिपिल्ले भाग दाखयात',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'कॅरोसेल',
  slide: 'स्लायड',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index}, वट्ट ${total}` : `${index}, वट्ट ${total}`),
  previous: 'फाटली स्लायड',
  next: 'फुडली स्लायड',
  play: 'आपसूक स्लायड शो सुरू करात',
  pause: 'आपसूक स्लायड शो थांबयात',
  indicators: 'दाखोवपाची स्लायड वेंचात',
  indicator: (index: number, _total: number, label?: string): string => (label ? `स्लायड ${index}: ${label}` : `स्लायड ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'कुशीची पट्टी',
  toggle: 'कुशीची पट्टी दाखयात वा लिपयात',
  collapse: 'कुशीची पट्टी आंखडायात',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'पर्यायी',
  invalid: 'चूक',
  completed: 'पुराय जालें',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'टॅब फाटीं सरकयात',
  scrollForward: 'टॅब फुडें सरकयात',
  moreTabs: 'आनीक टॅब',
  close: 'बंद करात',
  addTab: 'टॅब जोडात',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'आनीक',
  scrollBack: 'फाटीं सरकयात',
  scrollForward: 'फुडें सरकयात',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'लोड जाता…',
  loadError: 'लोड जावंक ना',
  retry: 'परत यत्न करात',
  rename: 'नांव बदलात: {label}',
  moved: { '=1': 'हालयलें: {label}', one: '{count} घटक हालयलो', other: '{count} घटक हालयले' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'मुखेल',
});
