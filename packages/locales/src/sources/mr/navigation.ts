// Marathi text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'पृष्ठ क्रमांकन',
  firstPage: 'पहिले पृष्ठ',
  previousPage: 'मागील पृष्ठ',
  nextPage: 'पुढील पृष्ठ',
  lastPage: 'शेवटचे पृष्ठ',
  previousPages: 'मागील पृष्ठे',
  nextPages: 'पुढील पृष्ठे',
  pageButton: 'पृष्ठ {page}',
  pageLabel: '',
  pagerInfo: '{pageCount} पैकी पृष्ठ {page}',
  pagerInfoUnknown: 'पृष्ठ {page}',
  pagerItems: '({count} आयटम)',
  pageSize: 'प्रति पृष्ठ आयटम',
  allItems: 'सर्व',
  goToPage: 'पृष्ठावर जा',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ब्रेडक्रंब',
  ellipsis: 'लपवलेले ब्रेडक्रंब दाखवा',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'कॅरोसेल',
  slide: 'स्लाइड',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${total} पैकी ${index}` : `${total} पैकी ${index}`),
  previous: 'मागील स्लाइड',
  next: 'पुढील स्लाइड',
  play: 'स्वयंचलित स्लाइड शो सुरू करा',
  pause: 'स्वयंचलित स्लाइड शो थांबवा',
  indicators: 'दाखवायची स्लाइड निवडा',
  indicator: (index: number, _total: number, label?: string): string => (label ? `स्लाइड ${index}: ${label}` : `स्लाइड ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'साइडबार',
  toggle: 'साइडबार दाखवा किंवा लपवा',
  collapse: 'साइडबार संकुचित करा',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ऐच्छिक',
  invalid: 'त्रुटी',
  completed: 'पूर्ण झाले',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'टॅब मागे स्क्रोल करा',
  scrollForward: 'टॅब पुढे स्क्रोल करा',
  moreTabs: 'आणखी टॅब',
  close: 'बंद करा',
  addTab: 'टॅब जोडा',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'आणखी',
  scrollBack: 'मागे स्क्रोल करा',
  scrollForward: 'पुढे स्क्रोल करा',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'लोड होत आहे…',
  loadError: 'लोड करता आले नाही',
  retry: 'पुन्हा प्रयत्न करा',
  rename: 'नाव बदला: {label}',
  moved: { '=1': 'हलवलेला आयटम: {label}', one: '{count} आयटम हलवला', other: '{count} आयटम हलवले' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'मुख्य',
});
