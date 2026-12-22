// da text of the @salmonui/navigation families (see ../da.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Sidenavigation',
  firstPage: 'Første side',
  previousPage: 'Forrige side',
  nextPage: 'Næste side',
  lastPage: 'Sidste side',
  previousPages: 'Forrige sider',
  nextPages: 'Næste sider',
  pageButton: 'Side {page}',
  pageLabel: '',
  pagerInfo: 'Side {page} af {pageCount}',
  pagerInfoUnknown: 'Side {page}',
  pagerItems: { one: '({count} element)', other: '({count} elementer)' },
  pageSize: 'Elementer pr. side',
  allItems: 'Alle',
  goToPage: 'Gå til side',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Brødkrummesti',
  ellipsis: 'Vis skjulte dele af brødkrummestien',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karrusel',
  slide: 'slide',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} af ${total}` : `${index} af ${total}`),
  previous: 'Forrige slide',
  next: 'Næste slide',
  play: 'Start automatisk diasshow',
  pause: 'Stop automatisk diasshow',
  indicators: 'Vælg slide, der skal vises',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slide ${index}: ${label}` : `Slide ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Sidepanel',
  toggle: 'Vis eller skjul sidepanel',
  collapse: 'Skjul sidepanel',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Valgfrit',
  invalid: 'Fejl',
  completed: 'Fuldført',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rul faner tilbage',
  scrollForward: 'Rul faner frem',
  moreTabs: 'Flere faner',
  close: 'Luk',
  addTab: 'Tilføj fane',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Mere',
  scrollBack: 'Rul tilbage',
  scrollForward: 'Rul frem',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Indlæser…',
  loadError: 'Indlæsning mislykkedes',
  retry: 'Prøv igen',
  rename: 'Omdøb {label}',
  moved: { '=1': 'Element flyttet: {label}', one: '{count} element er flyttet', other: '{count} elementer er flyttet' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Hovedmenu',
});
