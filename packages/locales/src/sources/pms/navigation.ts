// Piedmontese text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginassion',
  firstPage: 'Prima pàgina',
  previousPage: 'Pàgina precedenta',
  nextPage: 'Pàgina apress',
  lastPage: 'Ùltima pàgina',
  previousPages: 'Pàgine precedente',
  nextPages: 'Pàgine apress',
  pageButton: 'Pàgina {page}',
  pageLabel: '',
  pagerInfo: 'Pàgina {page} ëd {pageCount}',
  pagerInfoUnknown: 'Pàgina {page}',
  pagerItems: { other: '({count} element)' },
  pageSize: 'Element për pàgina',
  allItems: 'Tuti',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Përcors',
  ellipsis: 'Mostré ij livej stërmà',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carosel',
  slide: 'diapositiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} ëd ${total}` : `${index} ëd ${total}`),
  previous: 'Diapositiva precedenta',
  next: 'Diapositiva apress',
  play: 'Fé parte la presentassion automàtica',
  pause: 'Fërmé la presentassion automàtica',
  indicators: 'Sërne la diapositiva da mostré',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositiva ${index}: ${label}` : `Diapositiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bara laterala',
  toggle: 'Mostré o stërmé la bara laterala',
  collapse: 'Saré la bara laterala',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opsional',
  invalid: 'Eror',
  completed: 'Completà',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Fé score le schede andré',
  scrollForward: 'Fé score le schede anans',
  moreTabs: 'Àutre schede',
  close: 'Saré',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Àutr',
  scrollBack: 'Fé score andré',
  scrollForward: 'Fé score anans',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'As caria…',
  loadError: 'Impossìbil carié',
  retry: 'Prové torna',
  rename: 'Cambié nòm: {label}',
  moved: { '=1': '{label}: bogià', other: '{count} element bogià' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Prinsipal',
});
