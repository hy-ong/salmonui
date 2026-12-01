// Romansh (Rumantsch Grischun) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginaziun',
  firstPage: 'Emprima pagina',
  previousPage: 'Pagina precedenta',
  nextPage: 'Proxima pagina',
  lastPage: 'Ultima pagina',
  previousPages: 'Paginas precedentas',
  nextPages: 'Proximas paginas',
  pageButton: 'Pagina {page}',
  pageLabel: '',
  pagerInfo: 'Pagina {page} da {pageCount}',
  pagerInfoUnknown: 'Pagina {page}',
  pagerItems: { one: '(1 element)', other: '({count} elements)' },
  pageSize: 'Elements per pagina',
  allItems: 'Tuts',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigaziun',
  ellipsis: 'Mussar ils nivels zuppads',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carussel',
  slide: 'diapositiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} da ${total}` : `${index} da ${total}`),
  previous: 'Diapositiva precedenta',
  next: 'Proxima diapositiva',
  play: 'Cumenzar la preschentaziun automatica',
  pause: 'Fermar la preschentaziun automatica',
  indicators: 'Tscherner la diapositiva da mussar',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositiva ${index}: ${label}` : `Diapositiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Trav laterala',
  toggle: 'Mussar u zuppentar la trav laterala',
  collapse: 'Reducir la trav laterala',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Facultativ',
  invalid: 'Errur',
  completed: 'Terminà',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rullar ils registers enavos',
  scrollForward: 'Rullar ils registers enavant',
  moreTabs: 'Ulteriurs registers',
  close: 'Serrar',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Dapli',
  scrollBack: 'Rullar enavos',
  scrollForward: 'Rullar enavant',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Chargiar…',
  loadError: 'Chargiar n’è betg reussì',
  retry: 'Empruvar anc ina giada',
  rename: 'Renumnar: {label}',
  moved: { '=1': 'Spustà: {label}', one: '{count} element spustà', other: '{count} elements spustads' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigaziun principala',
});
