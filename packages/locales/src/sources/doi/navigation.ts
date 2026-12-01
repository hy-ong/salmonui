// Dogri text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'सफे',
  firstPage: 'पैह्ला सफा',
  previousPage: 'पिछला सफा',
  nextPage: 'अगला सफा',
  lastPage: 'आखरी सफा',
  previousPages: 'पिछले सफे',
  nextPages: 'अगले सफे',
  pageButton: 'सफा {page}',
  pageLabel: '',
  pagerInfo: 'सफा {page} / {pageCount}',
  pagerInfoUnknown: 'सफा {page}',
  pagerItems: { one: '({count} चीज)', other: '({count} चीजां)' },
  pageSize: 'हर सफे पर चीजां',
  allItems: 'सारे',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ब्रेडक्रंब',
  ellipsis: 'लुके दे ब्रेडक्रंब दस्सो',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'कैरोसेल',
  slide: 'स्लाइड',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'पिछली स्लाइड',
  next: 'अगली स्लाइड',
  play: 'आपूं चलने आह्ला स्लाइड शो शुरू करो',
  pause: 'आपूं चलने आह्ला स्लाइड शो रोको',
  indicators: 'दस्सने आस्तै स्लाइड चुनो',
  indicator: (index: number, _total: number, label?: string): string => (label ? `स्लाइड ${index}: ${label}` : `स्लाइड ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'साइडबार',
  toggle: 'साइडबार दस्सो जां लकाओ',
  collapse: 'साइडबार समेटो',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'मर्जी मताबक',
  invalid: 'गल्ती',
  completed: 'पूरा होई गेआ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'टैब पिच्छें स्क्रोल करो',
  scrollForward: 'टैब अग्गें स्क्रोल करो',
  moreTabs: 'होर टैब',
  close: 'बंद करो',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'होर',
  scrollBack: 'पिच्छें स्क्रोल करो',
  scrollForward: 'अग्गें स्क्रोल करो',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'लोड होआ करदा ऐ…',
  loadError: 'लोड नेईं होई सकेआ',
  retry: 'फ्ही कोशश करो',
  rename: 'नांऽ बदलो: {label}',
  moved: 'सरकाया गेआ: {label}',
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'मुक्ख',
});
