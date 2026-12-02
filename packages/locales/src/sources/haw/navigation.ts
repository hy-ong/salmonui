// Hawaiian text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Nā ʻaoʻao',
  firstPage: 'ʻAoʻao mua loa',
  previousPage: 'ʻAoʻao ma mua',
  nextPage: 'ʻAoʻao ma hope',
  lastPage: 'ʻAoʻao hope loa',
  previousPages: 'Nā ʻaoʻao ma mua',
  nextPages: 'Nā ʻaoʻao ma hope',
  pageButton: 'ʻAoʻao {page}',
  pageLabel: '',
  pagerInfo: '{page} o {pageCount} ʻaoʻao',
  pagerInfoUnknown: 'ʻAoʻao {page}',
  pagerItems: { one: '(1 mea)', other: '({count} mea)' },
  pageSize: 'Nā mea o kēlā me kēia ʻaoʻao',
  allItems: 'A pau',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Ala hoʻi',
  ellipsis: 'Hōʻike i nā loulou ala i hūnā ʻia',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'hōʻike kiʻi',
  slide: 'kiʻi',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} o ${total}` : `${index} o ${total}`),
  previous: 'Kiʻi ma mua',
  next: 'Kiʻi ma hope',
  play: 'Hoʻomaka i ka hōʻike kiʻi ʻakomi',
  pause: 'Hoʻōki i ka hōʻike kiʻi ʻakomi',
  indicators: 'Koho i ke kiʻi e hōʻike ai',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Kiʻi ${index}: ${label}` : `Kiʻi ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Pā ʻaoʻao',
  toggle: 'Hōʻike a hūnā i ka pā ʻaoʻao',
  collapse: 'Hūnā i ka pā ʻaoʻao',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Koho wale',
  invalid: 'Hewa',
  completed: 'Ua pau',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Pōkaʻa i nā lepe i hope',
  scrollForward: 'Pōkaʻa i nā lepe i mua',
  moreTabs: 'Nā lepe hou aku',
  close: 'Pani',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Hou aku',
  scrollBack: 'Pōkaʻa i hope',
  scrollForward: 'Pōkaʻa i mua',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ke hoʻouka nei…',
  loadError: 'ʻAʻole i kūleʻa ka hoʻouka ʻana',
  retry: 'Hoʻāʻo hou',
  rename: 'Kapa hou iā {label}',
  moved: { one: 'Ua hoʻoneʻe ʻia ʻo {label}', other: 'Ua hoʻoneʻe ʻia ʻo {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Nui',
});
