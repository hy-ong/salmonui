// Telugu text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'పేజీల నావిగేషన్',
  firstPage: 'మొదటి పేజీ',
  previousPage: 'మునుపటి పేజీ',
  nextPage: 'తర్వాతి పేజీ',
  lastPage: 'చివరి పేజీ',
  previousPages: 'మునుపటి పేజీలు',
  nextPages: 'తర్వాతి పేజీలు',
  pageButton: 'పేజీ {page}',
  pageLabel: '',
  pagerInfo: 'పేజీ {page} / {pageCount}',
  pagerInfoUnknown: 'పేజీ {page}',
  pagerItems: { one: '({count} అంశం)', other: '({count} అంశాలు)' },
  pageSize: 'ఒక్కో పేజీలో అంశాలు',
  allItems: 'అన్నీ',
  goToPage: 'పేజీకి వెళ్లండి',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'బ్రెడ్‌క్రంబ్',
  ellipsis: 'దాచిన బ్రెడ్‌క్రంబ్‌లను చూపండి',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'కరోసెల్',
  slide: 'స్లయిడ్',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'మునుపటి స్లయిడ్',
  next: 'తర్వాతి స్లయిడ్',
  play: 'ఆటోమేటిక్ స్లయిడ్ షోను ప్రారంభించండి',
  pause: 'ఆటోమేటిక్ స్లయిడ్ షోను ఆపివేయండి',
  indicators: 'చూపాల్సిన స్లయిడ్‌ను ఎంచుకోండి',
  indicator: (index: number, _total: number, label?: string): string => (label ? `స్లయిడ్ ${index}: ${label}` : `స్లయిడ్ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'సైడ్‌బార్',
  toggle: 'సైడ్‌బార్‌ను చూపండి లేదా దాచండి',
  collapse: 'సైడ్‌బార్‌ను కుదించండి',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ఐచ్ఛికం',
  invalid: 'లోపం',
  completed: 'పూర్తయింది',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ట్యాబ్‌లను వెనుకకు స్క్రోల్ చేయండి',
  scrollForward: 'ట్యాబ్‌లను ముందుకు స్క్రోల్ చేయండి',
  moreTabs: 'మరిన్ని ట్యాబ్‌లు',
  close: 'మూసివేయండి',
  addTab: 'ట్యాబ్‌ను జోడించండి',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'మరిన్ని',
  scrollBack: 'వెనుకకు స్క్రోల్ చేయండి',
  scrollForward: 'ముందుకు స్క్రోల్ చేయండి',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'లోడ్ అవుతోంది…',
  loadError: 'లోడ్ చేయడం సాధ్యపడలేదు',
  retry: 'మళ్లీ ప్రయత్నించండి',
  rename: 'పేరు మార్చండి: {label}',
  moved: { one: 'తరలించినది: {label}', other: '{count} అంశాలను తరలించారు' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ప్రధాన మెనూ',
});
