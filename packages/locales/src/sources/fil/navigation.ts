// Filipino text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Pagination',
  firstPage: 'Unang page',
  previousPage: 'Nakaraang page',
  nextPage: 'Susunod na page',
  lastPage: 'Huling page',
  previousPages: 'Mga nakaraang page',
  nextPages: 'Mga susunod na page',
  pageButton: 'Page {page}',
  pageLabel: '',
  pagerInfo: 'Page {page} sa {pageCount}',
  pagerInfoUnknown: 'Page {page}',
  pagerItems: { one: '({count} item)', other: '({count} na item)' },
  pageSize: 'Mga item bawat page',
  allItems: 'Lahat',
  goToPage: 'Pumunta sa page',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Breadcrumb',
  ellipsis: 'Ipakita ang mga nakatagong breadcrumb',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carousel',
  slide: 'slide',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} sa ${total}` : `${index} sa ${total}`),
  previous: 'Nakaraang slide',
  next: 'Susunod na slide',
  play: 'Simulan ang awtomatikong slide show',
  pause: 'Ihinto ang awtomatikong slide show',
  indicators: 'Pumili ng slide na ipapakita',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slide ${index}: ${label}` : `Slide ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Sidebar',
  toggle: 'Ipakita o itago ang sidebar',
  collapse: 'I-collapse ang sidebar',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opsyonal',
  invalid: 'Error',
  completed: 'Nakumpleto',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'I-scroll pabalik ang mga tab',
  scrollForward: 'I-scroll pasulong ang mga tab',
  moreTabs: 'Higit pang tab',
  close: 'Isara',
  addTab: 'Magdagdag ng tab',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Higit pa',
  scrollBack: 'Mag-scroll pabalik',
  scrollForward: 'Mag-scroll pasulong',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Naglo-load…',
  loadError: 'Hindi na-load',
  retry: 'Subukang muli',
  rename: 'Palitan ang pangalan ng {label}',
  moved: { '=1': 'Inilipat ang {label}', one: '{count} item ang inilipat', other: '{count} na item ang inilipat' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Pangunahin',
});
