// Kashmiri (Devanagari script) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'सफ़न हॖंज़ तरतीब',
  firstPage: 'अव्वल सफ़ॖ',
  previousPage: 'पतिम सफ़ॖ',
  nextPage: 'यिनवोल सफ़ॖ',
  lastPage: 'आख़िरी सफ़ॖ',
  previousPages: 'पतिम्य सफ़ॖ',
  nextPages: 'यिनवाल्य सफ़ॖ',
  pageButton: 'सफ़ॖ {page}',
  pageLabel: '',
  pagerInfo: 'सफ़ॖ {page}, कुल {pageCount}',
  pagerInfoUnknown: 'सफ़ॖ {page}',
  pagerItems: { one: '({count} चीज़)', other: '({count} चीज़ॖ)' },
  pageSize: 'प्रथ सफ़स प्यठ चीज़ॖ',
  allItems: 'सारी',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'वथ',
  ellipsis: 'खटिथ हिस्सॖ हावुन',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'कैरोसेल',
  slide: 'स्लाइड',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index}, कुल ${total}` : `${index}, कुल ${total}`),
  previous: 'पतिम स्लाइड',
  next: 'यिनवोल स्लाइड',
  play: 'ख़ुदकार स्लाइड शो शुरू करुन',
  pause: 'ख़ुदकार स्लाइड शो बंद करुन',
  indicators: 'हावनॖ बापथ स्लाइड च़ारुन',
  indicator: (index: number, _total: number, label?: string): string => (label ? `स्लाइड ${index}: ${label}` : `स्लाइड ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'साइड बार',
  toggle: 'साइड बार हावुन या खटुन',
  collapse: 'साइड बार वलुन',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'इख़्तियारी',
  invalid: 'ग़लती',
  completed: 'मुकम्मल',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'टैब पथ कुन स्क्रोल करुन',
  scrollForward: 'टैब ब्रोंठ कुन स्क्रोल करुन',
  moreTabs: 'ज़्यादॖ टैब',
  close: 'बंद करुन',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ज़्यादॖ',
  scrollBack: 'पथ कुन स्क्रोल करुन',
  scrollForward: 'ब्रोंठ कुन स्क्रोल करुन',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'लोड गछान…',
  loadError: 'लोड करनस मंज़ नाकाम',
  retry: 'दुबारॖ कूशिश करुन',
  rename: 'नाव बदलावुन: {label}',
  moved: { one: '{label} गव', other: '{count} चीज़ॖ गयि' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'अहम',
});
