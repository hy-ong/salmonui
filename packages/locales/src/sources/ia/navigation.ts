// Interlingua text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Pagination',
  firstPage: 'Prime pagina',
  previousPage: 'Pagina precedente',
  nextPage: 'Pagina sequente',
  lastPage: 'Ultime pagina',
  previousPages: 'Paginas precedente',
  nextPages: 'Paginas sequente',
  pageButton: 'Pagina {page}',
  pageLabel: '',
  pagerInfo: 'Pagina {page} de {pageCount}',
  pagerInfoUnknown: 'Pagina {page}',
  pagerItems: { one: '({count} elemento)', other: '({count} elementos)' },
  pageSize: 'Elementos per pagina',
  allItems: 'Toto',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Cammino de navigation',
  ellipsis: 'Monstrar le elementos celate del cammino',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carrussel',
  slide: 'diapositiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} de ${total}` : `${index} de ${total}`),
  previous: 'Diapositiva precedente',
  next: 'Diapositiva sequente',
  play: 'Comenciar le presentation automatic',
  pause: 'Arrestar le presentation automatic',
  indicators: 'Seliger le diapositiva a monstrar',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositiva ${index}: ${label}` : `Diapositiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barra lateral',
  toggle: 'Monstrar o celar le barra lateral',
  collapse: 'Plicar le barra lateral',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Optional',
  invalid: 'Error',
  completed: 'Completate',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rolar le schedas a retro',
  scrollForward: 'Rolar le schedas in avante',
  moreTabs: 'Altere schedas',
  close: 'Clauder',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Plus',
  scrollBack: 'Rolar a retro',
  scrollForward: 'Rolar in avante',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Cargamento…',
  loadError: 'Impossibile cargar',
  retry: 'Reprobar',
  rename: 'Renominar {label}',
  moved: { '=1': '{label} displaciate', one: '{count} elemento displaciate', other: '{count} elementos displaciate' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Principal',
});
