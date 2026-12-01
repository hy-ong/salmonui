// Ladin (Val Badia, the variety of the CLDR lld data) text of the
// @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginaziun',
  firstPage: 'Pröma plata',
  previousPage: 'Plata da denant',
  nextPage: 'Plata che vëgn',
  lastPage: 'Ultima plata',
  previousPages: 'Plates da denant',
  nextPages: 'Plates che vëgn',
  pageButton: 'Plata {page}',
  pageLabel: '',
  pagerInfo: '{page} de {pageCount} plates',
  pagerInfoUnknown: 'Plata {page}',
  pagerItems: { one: '(1 elemënt)', many: '({count} elemënc)', other: '({count} elemënc)' },
  pageSize: 'Elemënc por plata',
  allItems: 'Düc',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Percurs',
  ellipsis: 'Mostré dut le percurs',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carosel',
  slide: 'diapositiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} de ${total}` : `${index} de ${total}`),
  previous: 'Diapositiva da denant',
  next: 'Diapositiva che vëgn',
  play: 'Taché ia la presentaziun automatica',
  pause: 'Fermé la presentaziun automatica',
  indicators: 'Tó fora la diapositiva da mostré',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositiva ${index}: ${label}` : `Diapositiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bara laterala',
  toggle: 'Daurí o stlüje la bara laterala',
  collapse: 'Stlüje la bara laterala',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Facoltatif',
  invalid: 'Fal',
  completed: 'Fenì',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Sposté les schedes indô',
  scrollForward: 'Sposté les schedes inant',
  moreTabs: 'Atres schedes',
  close: 'Stlüje',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Deplü',
  scrollBack: 'Sposté indô',
  scrollForward: 'Sposté inant',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ciariamënt…',
  loadError: 'Impossibl de ciarié',
  retry: 'Proé danü',
  rename: 'Mudé l’inom: {label}',
  moved: { one: 'Sposté: {label}', many: 'Sposté: {label}', other: 'Sposté: {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menü prinzipal',
});
