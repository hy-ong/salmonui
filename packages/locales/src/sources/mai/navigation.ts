// Maithili text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'पृष्ठांकन',
  firstPage: 'पहिल पृष्ठ',
  previousPage: 'पछिला पृष्ठ',
  nextPage: 'अगिला पृष्ठ',
  lastPage: 'अंतिम पृष्ठ',
  previousPages: 'पछिला पृष्ठ सभ',
  nextPages: 'अगिला पृष्ठ सभ',
  pageButton: 'पृष्ठ {page}',
  pageLabel: '',
  pagerInfo: 'पृष्ठ {page}/{pageCount}',
  pagerInfoUnknown: 'पृष्ठ {page}',
  pagerItems: '({count} आइटम)',
  pageSize: 'प्रति पृष्ठ आइटम',
  allItems: 'सभ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ब्रेडक्रम्ब',
  ellipsis: 'नुकाएल ब्रेडक्रम्ब देखाउ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'कैरोसेल',
  slide: 'स्लाइड',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index}/${total}` : `${index}/${total}`),
  previous: 'पछिला स्लाइड',
  next: 'अगिला स्लाइड',
  play: 'स्वचालित स्लाइड शो आरम्भ करू',
  pause: 'स्वचालित स्लाइड शो रोकू',
  indicators: 'देखएबाक लेल स्लाइड चुनू',
  indicator: (index: number, _total: number, label?: string): string => (label ? `स्लाइड ${index}: ${label}` : `स्लाइड ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'साइडबार',
  toggle: 'साइडबार देखाउ वा नुकाउ',
  collapse: 'साइडबार समेटू',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'वैकल्पिक',
  invalid: 'त्रुटि',
  completed: 'पूरा भेल',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'टैब पाछाँ स्क्रॉल करू',
  scrollForward: 'टैब आगाँ स्क्रॉल करू',
  moreTabs: 'आर टैब',
  close: 'बन्न करू',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'आर',
  scrollBack: 'पाछाँ स्क्रॉल करू',
  scrollForward: 'आगाँ स्क्रॉल करू',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'लोड भऽ रहल अछि…',
  loadError: 'लोड नहि भऽ सकल',
  retry: 'फेर प्रयास करू',
  rename: 'नाम बदलू: {label}',
  moved: { '=1': '{label} ससारल गेल', other: 'ससारल आइटम: {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'मुख्य',
});
