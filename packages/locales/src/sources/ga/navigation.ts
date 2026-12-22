// Irish text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Uimhriú leathanach',
  firstPage: 'An chéad leathanach',
  previousPage: 'An leathanach roimhe seo',
  nextPage: 'An chéad leathanach eile',
  lastPage: 'An leathanach deireanach',
  previousPages: 'Na leathanaigh roimhe seo',
  nextPages: 'Na chéad leathanaigh eile',
  pageButton: 'Leathanach {page}',
  pageLabel: '',
  pagerInfo: 'Leathanach {page} as {pageCount}',
  pagerInfoUnknown: 'Leathanach {page}',
  pagerItems: { one: '({count} mhír)', two: '({count} mhír)', few: '({count} mhír)', many: '({count} mír)', other: '({count} mír)' },
  pageSize: 'Míreanna in aghaidh an leathanaigh',
  allItems: 'Uile',
  goToPage: 'Léim go leathanach',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Conair nascleanúna',
  ellipsis: 'Taispeáin na céimeanna folaithe den chonair',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carasal',
  slide: 'sleamhnán',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} as ${total}` : `${index} as ${total}`),
  previous: 'An sleamhnán roimhe seo',
  next: 'An chéad sleamhnán eile',
  play: 'Tosaigh an taispeántas sleamhnán uathoibríoch',
  pause: 'Stop an taispeántas sleamhnán uathoibríoch',
  indicators: 'Roghnaigh an sleamhnán le taispeáint',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Sleamhnán ${index}: ${label}` : `Sleamhnán ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barra taoibh',
  toggle: 'Taispeáin nó folaigh an barra taoibh',
  collapse: 'Laghdaigh an barra taoibh',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Roghnach',
  invalid: 'Earráid',
  completed: 'Críochnaithe',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Scrollaigh na cluaisíní siar',
  scrollForward: 'Scrollaigh na cluaisíní ar aghaidh',
  moreTabs: 'Tuilleadh cluaisíní',
  close: 'Dún',
  addTab: 'Cuir cluaisín leis',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Tuilleadh',
  scrollBack: 'Scrollaigh siar',
  scrollForward: 'Scrollaigh ar aghaidh',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Á lódáil…',
  loadError: 'Theip ar an lódáil',
  retry: 'Bain triail eile as',
  rename: 'Athainmnigh {label}',
  moved: { one: 'Bogadh {label}', two: 'Bogadh {count} mhír', few: 'Bogadh {count} mhír', many: 'Bogadh {count} mír', other: 'Bogadh {count} mír' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Príomhroghchlár',
});
