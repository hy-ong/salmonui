// Haryanvi text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'पन्ने बदलण के बटण',
  firstPage: 'पहला पन्ना',
  previousPage: 'पाछला पन्ना',
  nextPage: 'अगला पन्ना',
  lastPage: 'आखरी पन्ना',
  previousPages: 'पाछले पन्ने',
  nextPages: 'अगले पन्ने',
  pageButton: 'पन्ना {page}',
  pageLabel: '',
  pagerInfo: 'पन्ना {page}, कुल पन्ने: {pageCount}',
  pagerInfoUnknown: 'पन्ना {page}',
  pagerItems: { other: '(आइटम: {count})' },
  pageSize: 'हर पन्ने पै आइटम',
  allItems: 'सारे',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'नेविगेशन का रास्ता',
  ellipsis: 'लुक्या होया रास्ता दिखाओ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'कैरोसेल',
  slide: 'स्लाइड',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${total} म्ह तै ${index}` : `${total} म्ह तै ${index}`),
  previous: 'पाछली स्लाइड',
  next: 'अगली स्लाइड',
  play: 'आप्पै चालण आळा स्लाइड शो सुरू करो',
  pause: 'आप्पै चालण आळा स्लाइड शो रोको',
  indicators: 'दिखाण खात्तर स्लाइड चुणो',
  indicator: (index: number, _total: number, label?: string): string => (label ? `स्लाइड ${index}: ${label}` : `स्लाइड ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'साइडबार',
  toggle: 'साइडबार दिखाओ या लुकाओ',
  collapse: 'साइडबार समेटो',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'जरूरी कोनी',
  invalid: 'गड़बड़',
  completed: 'पूरा होग्या',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'टैब पाच्छै नै स्क्रॉल करो',
  scrollForward: 'टैब आग्गै नै स्क्रॉल करो',
  moreTabs: 'और टैब',
  close: 'बंद करो',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'और',
  scrollBack: 'पाच्छै नै स्क्रॉल करो',
  scrollForward: 'आग्गै नै स्क्रॉल करो',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'लोड हो रह्या सै…',
  loadError: 'लोड कोनी हो सक्या',
  retry: 'फेर कोसिस करो',
  rename: '{label} का नाम बदलो',
  moved: { '=1': '{label} सरका दिया', other: '{count} आइटम सरका दिए' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'मुख्य',
});
