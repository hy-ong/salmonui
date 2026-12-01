// Uyghur (Arabic script) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'بەت ئالماشتۇرۇش',
  firstPage: 'بىرىنچى بەت',
  previousPage: 'ئالدىنقى بەت',
  nextPage: 'كېيىنكى بەت',
  lastPage: 'ئاخىرقى بەت',
  previousPages: 'ئالدىنقى بەتلەر',
  nextPages: 'كېيىنكى بەتلەر',
  pageButton: '{page}-بەت',
  pageLabel: '',
  pagerInfo: '{page} / {pageCount} بەت',
  pagerInfoUnknown: '{page}-بەت',
  pagerItems: '({count} تۈر)',
  pageSize: 'ھەر بەتتىكى تۈر',
  allItems: 'ھەممىسى',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'يول كۆرسەتكۈچ',
  ellipsis: 'يوشۇرۇن بۆلەكلەرنى كۆرسىتىش',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ئايلانما كۆرسەتكۈچ',
  slide: 'سلايد',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}، ${index} / ${total}` : `${index} / ${total}`),
  previous: 'ئالدىنقى سلايد',
  next: 'كېيىنكى سلايد',
  play: 'ئاپتوماتىك قويۇشنى باشلاش',
  pause: 'ئاپتوماتىك قويۇشنى توختىتىش',
  indicators: 'كۆرسىتىدىغان سلايدنى تاللاڭ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `${index}-سلايد: ${label}` : `${index}-سلايد`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'يان تاختا',
  toggle: 'يان تاختىنى ئېچىش ياكى تاقاش',
  collapse: 'يان تاختىنى يىغىش',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ئىختىيارىي',
  invalid: 'خاتالىق',
  completed: 'تاماملاندى',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'بەتكۈچلەرنى ئارقىغا سىيرىش',
  scrollForward: 'بەتكۈچلەرنى ئالدىغا سىيرىش',
  moreTabs: 'باشقا بەتكۈچلەر',
  close: 'تاقاش',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'تېخىمۇ كۆپ',
  scrollBack: 'ئارقىغا سىيرىش',
  scrollForward: 'ئالدىغا سىيرىش',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'يۈكلىنىۋاتىدۇ…',
  loadError: 'يۈكلىيەلمىدى',
  retry: 'قايتا سىناش',
  rename: 'نامىنى ئۆزگەرتىش: {label}',
  moved: { '=1': 'يۆتكەلدى: {label}', one: '{count} تۈر يۆتكەلدى', other: '{count} تۈر يۆتكەلدى' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ئاساسىي',
});
