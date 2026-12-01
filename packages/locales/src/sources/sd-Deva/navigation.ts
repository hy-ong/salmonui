// Sindhi (Devanagari script) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'सफ़नि जी चूंड',
  firstPage: 'पहिरियों सफ़ो',
  previousPage: 'पोयों सफ़ो',
  nextPage: 'अॻियों सफ़ो',
  lastPage: 'आख़िरी सफ़ो',
  previousPages: 'पोयां सफ़ा',
  nextPages: 'अॻियां सफ़ा',
  pageButton: 'सफ़ो {page}',
  pageLabel: '',
  pagerInfo: 'सफ़ो {page} / {pageCount}',
  pagerInfoUnknown: 'सफ़ो {page}',
  pagerItems: '({count} आइटम)',
  pageSize: 'फ़ी सफ़ो आइटम',
  allItems: 'सभु',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'सफ़े जो रस्तो',
  ellipsis: 'रस्ते जा लिकल हिस्सा ॾेखारियो',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'कैरोसल',
  slide: 'स्लाइड',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${total} मां ${index}` : `${total} मां ${index}`),
  previous: 'पोयों स्लाइड',
  next: 'अॻियों स्लाइड',
  play: 'स्लाइडुनि जी ख़ुदकार नुमाइश शुरू करियो',
  pause: 'स्लाइडुनि जी ख़ुदकार नुमाइश रोकियो',
  indicators: 'ॾेखारण लाइ स्लाइड चूंडियो',
  indicator: (index: number, _total: number, label?: string): string => (label ? `स्लाइड ${index}: ${label}` : `स्लाइड ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'पासे वारी पट्टी',
  toggle: 'पासे वारी पट्टी ॾेखारियो या लिकायो',
  collapse: 'पासे वारी पट्टी सुकोड़ियो',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'इख़्तियारी',
  invalid: 'ग़लती',
  completed: 'मुकमल',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'टैब पोइते सरकायो',
  scrollForward: 'टैब अॻिते सरकायो',
  moreTabs: 'वधीक टैब',
  close: 'बंद करियो',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'वधीक',
  scrollBack: 'पोइते सरकायो',
  scrollForward: 'अॻिते सरकायो',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'लोड थी रहियो आहे…',
  loadError: 'लोड न थी सघियो',
  retry: 'ॿीहर कोशिश करियो',
  rename: 'नालो तब्दील करियो: {label}',
  moved: { one: 'मुंतक़िल थियो: {label}', other: '{count} आइटम मुंतक़िल थिया' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'मुख्य',
});
