// Kazakh (Arabic script, as written in China) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'بەتتەر بويىنشا شارلاۋ',
  firstPage: 'ٴبىرىنشى بەت',
  previousPage: 'الدىڭعى بەت',
  nextPage: 'كەلەسى بەت',
  lastPage: 'سوڭعى بەت',
  previousPages: 'الدىڭعى بەتتەر',
  nextPages: 'كەلەسى بەتتەر',
  pageButton: '{page}-بەت',
  pageLabel: '',
  pagerInfo: '{page}-بەت، بارلىعى {pageCount} بەت',
  pagerInfoUnknown: '{page}-بەت',
  pagerItems: '({count} ەلەمەنت)',
  pageSize: 'بەتتەگى ەلەمەنتتەر سانى',
  allItems: 'بارلىعى',
  goToPage: 'بەتكە ٴوتۋ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ناۆيگاتسيا تىزبەگى',
  ellipsis: 'ناۆيگاتسيا تىزبەگىنىڭ جاسىرىن بولىگىن كورسەتۋ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'كارۋسەل',
  slide: 'سلايد',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}، ${index} / ${total}` : `${index} / ${total}`),
  previous: 'الدىڭعى سلايد',
  next: 'كەلەسى سلايد',
  play: 'اۆتوماتتى سلايد كورسەتىلىمىن باستاۋ',
  pause: 'اۆتوماتتى سلايد كورسەتىلىمىن توقتاتۋ',
  indicators: 'كورسەتىلەتىن سلايدتى تاڭداۋ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `${index}-سلايد: ${label}` : `${index}-سلايد`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'بۇيىرلىك تاقتا',
  toggle: 'بۇيىرلىك تاقتانى كورسەتۋ نەمەسە جاسىرۋ',
  collapse: 'بۇيىرلىك تاقتانى جيۋ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'مىندەتتى ەمەس',
  invalid: 'قاتە',
  completed: 'اياقتالدى',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'قويىندىلاردى ارتقا اينالدىرۋ',
  scrollForward: 'قويىندىلاردى العا اينالدىرۋ',
  moreTabs: 'باسقا قويىندىلار',
  close: 'جابۋ',
  addTab: 'قويىندى قوسۋ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'تاعى',
  scrollBack: 'ارتقا اينالدىرۋ',
  scrollForward: 'العا اينالدىرۋ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'جۇكتەلۋدە…',
  loadError: 'جۇكتەۋ مۇمكىن بولمادى',
  retry: 'قايتالاپ كورۋ',
  rename: 'اتاۋىن وزگەرتۋ: {label}',
  moved: { one: '{label} جىلجىتىلدى', other: '{count} ەلەمەنت جىلجىتىلدى' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'نەگىزگى',
});
