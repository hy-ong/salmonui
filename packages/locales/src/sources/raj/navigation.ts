// Rajasthani text of the @salmonui/navigation families (Devanagari,
// Marwari-based standard). Rajasthani has no plural forms in CLDR; a single
// moved tree item is named with "=1".

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'पाना',
  firstPage: 'पैलो पानो',
  previousPage: 'पाछलो पानो',
  nextPage: 'अगलो पानो',
  lastPage: 'छेहलो पानो',
  previousPages: 'पाछला पाना',
  nextPages: 'अगला पाना',
  pageButton: 'पानो {page}',
  pageLabel: '',
  pagerInfo: 'पानो {page} / {pageCount}',
  pagerInfoUnknown: 'पानो {page}',
  pagerItems: { other: '({count} आइटम)' },
  pageSize: 'एक पानै पर आइटम',
  allItems: 'सगळा',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'मारग री निसाणी',
  ellipsis: 'लुक्योड़ा मारग दिखावो',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'कैरोसेल',
  slide: 'स्लाइड',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${total} मांय सूं ${index}` : `${total} मांय सूं ${index}`),
  previous: 'पाछली स्लाइड',
  next: 'अगली स्लाइड',
  play: 'आपै ई स्लाइड दिखावणो सरू करो',
  pause: 'आपै ई स्लाइड दिखावणो बंद करो',
  indicators: 'दिखावण सारू स्लाइड चुणो',
  indicator: (index: number, _total: number, label?: string): string => (label ? `स्लाइड ${index}: ${label}` : `स्लाइड ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'साइडबार',
  toggle: 'साइडबार खोलो या बंद करो',
  collapse: 'साइडबार समेटो',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'मरजी रो',
  invalid: 'गळती',
  completed: 'पूरो हुयो',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'टैब लारै सरकावो',
  scrollForward: 'टैब आगै सरकावो',
  moreTabs: 'और टैब',
  close: 'बंद करो',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'और',
  scrollBack: 'लारै सरकावो',
  scrollForward: 'आगै सरकावो',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'लोड हो रह्यो है…',
  loadError: 'लोड कोनी हो सक्यो',
  retry: 'फेरूं कोसिस करो',
  rename: '{label} रो नांव बदळो',
  moved: { '=1': '{label} सरकायो', other: '{count} आइटम सरकाया' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'मुख्य',
});
