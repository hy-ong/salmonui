// Bhojpuri text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'पन्ना बदले के बटन',
  firstPage: 'पहिला पन्ना',
  previousPage: 'पिछिला पन्ना',
  nextPage: 'अगिला पन्ना',
  lastPage: 'आखिरी पन्ना',
  previousPages: 'पिछिला पन्ना सभ',
  nextPages: 'अगिला पन्ना सभ',
  pageButton: 'पन्ना {page}',
  pageLabel: '',
  pagerInfo: '{pageCount} पन्ना में से {page}',
  pagerInfoUnknown: 'पन्ना {page}',
  pagerItems: { one: '({count} गो आइटम)', other: '({count} गो आइटम)' },
  pageSize: 'हर पन्ना पर आइटम',
  allItems: 'सभ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'नेविगेशन के रास्ता',
  ellipsis: 'लुकाइल रास्ता देखाईं',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'कैरोसेल',
  slide: 'स्लाइड',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${total} में से ${index}` : `${total} में से ${index}`),
  previous: 'पिछिला स्लाइड',
  next: 'अगिला स्लाइड',
  play: 'अपने आप स्लाइड शो सुरु करीं',
  pause: 'अपने आप स्लाइड शो रोकीं',
  indicators: 'देखावे खातिर स्लाइड चुनीं',
  indicator: (index: number, _total: number, label?: string): string => (label ? `स्लाइड ${index}: ${label}` : `स्लाइड ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'साइडबार',
  toggle: 'साइडबार देखाईं भा लुकाईं',
  collapse: 'साइडबार समेटीं',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'जरूरी नइखे',
  invalid: 'गड़बड़ी',
  completed: 'पूरा भइल',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'टैब पीछे स्क्रॉल करीं',
  scrollForward: 'टैब आगे स्क्रॉल करीं',
  moreTabs: 'अउरी टैब',
  close: 'बंद करीं',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'अउरी',
  scrollBack: 'पीछे स्क्रॉल करीं',
  scrollForward: 'आगे स्क्रॉल करीं',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'लोड हो रहल बा…',
  loadError: 'लोड ना हो पावल',
  retry: 'फेर से कोसिस करीं',
  rename: '{label} के नाम बदलीं',
  moved: { one: '{label} खिसकावल गइल', other: '{count} गो आइटम खिसकावल गइल' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'मुख्य',
});
