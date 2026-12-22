// Hindi text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'पेज नेविगेशन',
  firstPage: 'पहला पेज',
  previousPage: 'पिछला पेज',
  nextPage: 'अगला पेज',
  lastPage: 'आखिरी पेज',
  previousPages: 'पिछले पेज',
  nextPages: 'अगले पेज',
  pageButton: 'पेज {page}',
  pageLabel: '',
  pagerInfo: '{pageCount} में से पेज {page}',
  pagerInfoUnknown: 'पेज {page}',
  pagerItems: '({count} आइटम)',
  pageSize: 'प्रति पेज आइटम',
  allItems: 'सभी',
  goToPage: 'पेज पर जाएँ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ब्रेडक्रंब',
  ellipsis: 'छिपे हुए ब्रेडक्रंब दिखाएँ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'कैरोसेल',
  slide: 'स्लाइड',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${total} में से ${index}` : `${total} में से ${index}`),
  previous: 'पिछली स्लाइड',
  next: 'अगली स्लाइड',
  play: 'स्वचालित स्लाइड शो शुरू करें',
  pause: 'स्वचालित स्लाइड शो रोकें',
  indicators: 'दिखाने के लिए स्लाइड चुनें',
  indicator: (index: number, _total: number, label?: string): string => (label ? `स्लाइड ${index}: ${label}` : `स्लाइड ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'साइडबार',
  toggle: 'साइडबार दिखाएँ या छिपाएँ',
  collapse: 'साइडबार संक्षिप्त करें',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'वैकल्पिक',
  invalid: 'त्रुटि',
  completed: 'पूरा हुआ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'टैब पीछे स्क्रोल करें',
  scrollForward: 'टैब आगे स्क्रोल करें',
  moreTabs: 'और टैब',
  close: 'बंद करें',
  addTab: 'टैब जोड़ें',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'और',
  scrollBack: 'पीछे स्क्रोल करें',
  scrollForward: 'आगे स्क्रोल करें',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'लोड हो रहा है…',
  loadError: 'लोड नहीं हो सका',
  retry: 'फिर कोशिश करें',
  rename: 'नाम बदलें: {label}',
  moved: { '=1': 'स्थान बदला गया: {label}', one: '{count} आइटम का स्थान बदला गया', other: '{count} आइटम के स्थान बदले गए' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'मुख्य',
});
