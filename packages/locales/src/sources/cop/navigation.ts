// Coptic (Bohairic) text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ⲛⲓⲥⲉⲗⲓⲥ',
  firstPage: 'ϯⲥⲉⲗⲓⲥ ⲛϩⲟⲩⲓⲧ',
  previousPage: 'ϯⲥⲉⲗⲓⲥ ⲉⲧⲁⲥⲥⲓⲛⲓ',
  nextPage: 'ϯⲥⲉⲗⲓⲥ ⲉⲑⲛⲏⲟⲩ',
  lastPage: 'ϯⲥⲉⲗⲓⲥ ⲛϩⲁⲉ',
  previousPages: 'ⲛⲓⲥⲉⲗⲓⲥ ⲉⲧⲁⲩⲥⲓⲛⲓ',
  nextPages: 'ⲛⲓⲥⲉⲗⲓⲥ ⲉⲑⲛⲏⲟⲩ',
  pageButton: 'ⲥⲉⲗⲓⲥ {page}',
  pageLabel: '',
  pagerInfo: 'ⲥⲉⲗⲓⲥ {page} / {pageCount}',
  pagerInfoUnknown: 'ⲥⲉⲗⲓⲥ {page}',
  pagerItems: '(ϩⲱⲃ: {count})',
  pageSize: 'ⲛⲓϩⲱⲃ ϧⲉⲛ ϯⲥⲉⲗⲓⲥ',
  allItems: 'ⲟⲩⲟⲛ ⲛⲓⲃⲉⲛ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ⲡⲓⲙⲱⲓⲧ',
  ellipsis: 'ⲟⲩⲱⲛϩ ⲛⲛⲓⲙⲁ ⲉⲧϩⲏⲡ ⲛⲧⲉ ⲡⲓⲙⲱⲓⲧ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ϩⲁⲛϩⲓⲕⲱⲛ ⲉⲩⲕⲱϯ',
  slide: 'ϩⲓⲕⲱⲛ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'ϯϩⲓⲕⲱⲛ ⲉⲧⲁⲥⲥⲓⲛⲓ',
  next: 'ϯϩⲓⲕⲱⲛ ⲉⲑⲛⲏⲟⲩ',
  play: 'ⲁⲣⲭⲉⲥⲑⲁⲓ ⲙⲡⲓⲟⲩⲱⲛϩ ⲙⲙⲓⲛ ⲙⲙⲟϥ',
  pause: 'ⲗⲟ ⲙⲡⲓⲟⲩⲱⲛϩ ⲙⲙⲓⲛ ⲙⲙⲟϥ',
  indicators: 'ⲥⲱⲧⲡ ⲛⲟⲩϩⲓⲕⲱⲛ ⲉⲟⲩⲟⲛϩⲥ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ϩⲓⲕⲱⲛ ${index}: ${label}` : `ϩⲓⲕⲱⲛ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ϯⲥⲁⲛⲓⲥ ⲛⲥⲁⲥⲁ',
  toggle: 'ⲟⲩⲱⲛϩ ⲓⲉ ϩⲱⲡ ⲛϯⲥⲁⲛⲓⲥ ⲛⲥⲁⲥⲁ',
  collapse: 'ⲑⲱⲟⲩϯ ⲛϯⲥⲁⲛⲓⲥ ⲛⲥⲁⲥⲁ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ⲟⲩⲁⲛⲁⲅⲕⲁⲓⲟⲛ ⲁⲛ',
  invalid: 'ⲥⲱⲣⲉⲙ',
  completed: 'ⲁϥϫⲱⲕ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ⲕⲓⲙ ⲛⲛⲓⲡⲓⲛⲁⲕⲓⲇⲓⲟⲛ ⲉⲫⲁϩⲟⲩ',
  scrollForward: 'ⲕⲓⲙ ⲛⲛⲓⲡⲓⲛⲁⲕⲓⲇⲓⲟⲛ ⲉⲡⲉⲙⲑⲟ',
  moreTabs: 'ϩⲁⲛⲕⲉⲡⲓⲛⲁⲕⲓⲇⲓⲟⲛ',
  close: 'ϣⲱⲧⲉⲙ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ϩⲟⲩⲟ',
  scrollBack: 'ⲕⲓⲙ ⲉⲫⲁϩⲟⲩ',
  scrollForward: 'ⲕⲓⲙ ⲉⲡⲉⲙⲑⲟ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ⲡⲓⲓⲛⲓ ⲉϧⲟⲩⲛ…',
  loadError: 'ⲙⲡⲟⲩϣϫⲉⲙϫⲟⲙ ⲛⲓⲛⲓ ⲙⲙⲟϥ ⲉϧⲟⲩⲛ',
  retry: 'ⲉⲣⲡⲓⲣⲁⲍⲓⲛ ⲛⲕⲉⲥⲟⲡ',
  rename: 'ϣⲓⲃϯ ⲙⲡⲓⲣⲁⲛ: {label}',
  moved: { '=1': '{label}: ⲁϥⲕⲓⲙ', other: 'ⲛⲓϩⲱⲃ ⲉⲧⲁⲩⲕⲓⲙ: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ⲡⲓⲕⲁⲧⲁⲗⲟⲅⲟⲥ ⲛⲛⲓϣϯ',
});
