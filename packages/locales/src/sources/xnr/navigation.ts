// Kangri text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'पन्ने',
  firstPage: 'पैह्ला पन्ना',
  previousPage: 'पिछला पन्ना',
  nextPage: 'अगला पन्ना',
  lastPage: 'आखरी पन्ना',
  previousPages: 'पिछले पन्ने',
  nextPages: 'अगले पन्ने',
  pageButton: 'पन्ना {page}',
  pageLabel: '',
  pagerInfo: 'पन्ना {page} / {pageCount}',
  pagerInfoUnknown: 'पन्ना {page}',
  pagerItems: { other: '(चीज़ां: {count})' },
  pageSize: 'हर पन्ने च चीज़ां',
  allItems: 'सारियां',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'रस्ता',
  ellipsis: 'छपेयो हिस्से दखा',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'स्लाइड शो',
  slide: 'स्लाइड',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'पिछली स्लाइड',
  next: 'अगली स्लाइड',
  play: 'अप्पूं चलणे वाळा स्लाइड शो चलाआ',
  pause: 'अप्पूं चलणे वाळा स्लाइड शो रोका',
  indicators: 'दखणे ताईं स्लाइड चुणा',
  indicator: (index: number, _total: number, label?: string): string => (label ? `स्लाइड ${index}: ${label}` : `स्लाइड ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'साइड पैनल',
  toggle: 'साइड पैनल खोला या बंद करा',
  collapse: 'साइड पैनल समेटा',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'मर्ज़ी दा',
  invalid: 'गलती',
  completed: 'पूरा होई गेया',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'टैब पिच्छे सरका',
  scrollForward: 'टैब अग्गे सरका',
  moreTabs: 'होर टैब',
  close: 'बंद करा',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'होर',
  scrollBack: 'पिच्छे सरका',
  scrollForward: 'अग्गे सरका',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'लोड होआ दा…',
  loadError: 'लोड नीं होई सकेया',
  retry: 'फिरी कोसत करा',
  rename: 'नां बदला: {label}',
  moved: { other: 'सरकाया: {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'मुख्य',
});
