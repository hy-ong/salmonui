// Sardinian text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginatzione',
  firstPage: 'Prima pàgina',
  previousPage: 'Pàgina pretzedente',
  nextPage: 'Pàgina sighente',
  lastPage: 'Ùrtima pàgina',
  previousPages: 'Pàginas pretzedentes',
  nextPages: 'Pàginas sighentes',
  pageButton: 'Pàgina {page}',
  pageLabel: '',
  pagerInfo: '{page} de {pageCount} pàginas',
  pagerInfoUnknown: 'Pàgina {page}',
  pagerItems: { one: '({count} elementu)', other: '({count} elementos)' },
  pageSize: 'Elementos pro pàgina',
  allItems: 'Totu',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Percursu de navigatzione',
  ellipsis: 'Mustra sos livellos cuados',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carosellu',
  slide: 'diapositiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} de ${total}` : `${index} de ${total}`),
  previous: 'Diapositiva pretzedente',
  next: 'Diapositiva sighente',
  play: 'Avia sa presentatzione automàtica',
  pause: 'Firma sa presentatzione automàtica',
  indicators: 'Sèbera sa diapositiva de mustrare',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositiva ${index}: ${label}` : `Diapositiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barra laterale',
  toggle: 'Mustra o cua sa barra laterale',
  collapse: 'Serra sa barra laterale',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Optzionale',
  invalid: 'Errore',
  completed: 'Cumpletadu',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Iscurre sas ischedas a in segus',
  scrollForward: 'Iscurre sas ischedas a in antis',
  moreTabs: 'Àteras ischedas',
  close: 'Serra',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Àteru',
  scrollBack: 'Iscurre a in segus',
  scrollForward: 'Iscurre a in antis',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Carrighende…',
  loadError: 'Carrigamentu faddidu',
  retry: 'Torra a proare',
  rename: 'Muda su nòmine de {label}',
  moved: { one: 'Tramudadu: {label}', other: 'Tramudados: {count} elementos' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Printzipale',
});
