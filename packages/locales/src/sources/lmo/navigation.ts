// Lombard (Western Lombard, in the classical Milanese-based spelling of the
// CLDR lmo data) text of the @salmonui/navigation families. Feminine nouns
// drop the final -a in the plural (pagina, pagin).
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginazion',
  firstPage: 'Prima pagina',
  previousPage: 'Pagina de prima',
  nextPage: 'Pagina dopo',
  lastPage: 'Ultima pagina',
  previousPages: 'Pagin de prima',
  nextPages: 'Pagin dopo',
  pageButton: 'Pagina {page}',
  pageLabel: '',
  pagerInfo: '{page} de {pageCount} pagin',
  pagerInfoUnknown: 'Pagina {page}',
  pagerItems: { other: '({count} element)' },
  pageSize: 'Element per pagina',
  allItems: 'Tucc',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Percors',
  ellipsis: 'Fà vedè tutt el percors',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carosell',
  slide: 'diapositiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} de ${total}` : `${index} de ${total}`),
  previous: 'Diapositiva de prima',
  next: 'Diapositiva dopo',
  play: 'Fà partì la presentazion automatega',
  pause: 'Fermà la presentazion automatega',
  indicators: 'Sernì la diapositiva de fà vedè',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositiva ${index}: ${label}` : `Diapositiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barra laterala',
  toggle: 'Dervì o serrà la barra laterala',
  collapse: 'Serrà la barra laterala',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Facoltativ',
  invalid: 'Sbali',
  completed: 'Completaa',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Spostà i sched indree',
  scrollForward: 'Spostà i sched innanz',
  moreTabs: 'Alter sched',
  close: 'Serrà',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Pussee',
  scrollBack: 'Spostà indree',
  scrollForward: 'Spostà innanz',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Dree a cargà…',
  loadError: 'Impossibil cargà',
  retry: 'Provà anmò',
  rename: 'Cambià nomm: {label}',
  moved: { other: 'Spostaa: {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menù principal',
});
