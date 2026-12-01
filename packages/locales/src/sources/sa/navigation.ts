// Sanskrit text of the @salmonui/navigation families. Sanskrit has only the
// plural form "other" in CLDR; the pager has its own formatter (no "=1"), so
// counts read as "वस्तुसंख्या: N".

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'पृष्ठाङ्कनम्',
  firstPage: 'प्रथमपृष्ठम्',
  previousPage: 'पूर्वपृष्ठम्',
  nextPage: 'अग्रिमपृष्ठम्',
  lastPage: 'अन्तिमपृष्ठम्',
  previousPages: 'पूर्वपृष्ठानि',
  nextPages: 'अग्रिमपृष्ठानि',
  pageButton: 'पृष्ठम् {page}',
  pageLabel: '',
  pagerInfo: 'पृष्ठम् {page} / {pageCount}',
  pagerInfoUnknown: 'पृष्ठम् {page}',
  pagerItems: { other: '(वस्तुसंख्या: {count})' },
  pageSize: 'प्रतिपृष्ठं वस्तूनि',
  allItems: 'सर्वाणि',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'मार्गदर्शिका',
  ellipsis: 'गुप्तमार्गांशप्रदर्शनम्',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'चित्रचक्रम्',
  slide: 'चित्रफलकम्',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'पूर्वफलकम्',
  next: 'अग्रिमफलकम्',
  play: 'स्वचालितप्रदर्शनारम्भः',
  pause: 'स्वचालितप्रदर्शनविरामः',
  indicators: 'प्रदर्शनाय फलकचयनम्',
  indicator: (index: number, _total: number, label?: string): string => (label ? `फलकम् ${index}: ${label}` : `फलकम् ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'पार्श्वफलकम्',
  toggle: 'पार्श्वफलकं दर्श्यतां गोप्यतां वा',
  collapse: 'पार्श्वफलकसंकोचनम्',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'वैकल्पिकम्',
  invalid: 'दोषः',
  completed: 'समाप्तम्',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'पूर्वविभागाः',
  scrollForward: 'अग्रिमविभागाः',
  moreTabs: 'अधिकविभागाः',
  close: 'पिधानम्',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'अधिकम्',
  scrollBack: 'पृष्ठतः सरणम्',
  scrollForward: 'अग्रतः सरणम्',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'आनीयते…',
  loadError: 'आनयनं विफलम्',
  retry: 'पुनः प्रयत्नः',
  rename: 'नामपरिवर्तनम्: {label}',
  moved: { '=1': 'स्थानान्तरितम्: {label}', other: 'स्थानान्तरितवस्तुसंख्या: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'मुख्यसूची',
});
