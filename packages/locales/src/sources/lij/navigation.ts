// Ligurian (Genoese, official spelling of the Académia Ligùstica do Brénno)
// text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginaçion',
  firstPage: 'Primma pagina',
  previousPage: 'Pagina precedente',
  nextPage: 'Pagina pròscima',
  lastPage: 'Urtima pagina',
  previousPages: 'Pagine precedenti',
  nextPages: 'Pagine pròscime',
  pageButton: 'Pagina {page}',
  pageLabel: '',
  pagerInfo: 'Pagina {page} de {pageCount}',
  pagerInfoUnknown: 'Pagina {page}',
  pagerItems: { one: '({count} elemento)', other: '({count} elementi)' },
  pageSize: 'Elementi pe pagina',
  allItems: 'Tutti',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Percorso de navegaçion',
  ellipsis: 'Mostrâ i elementi ascosi do percorso',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'caroselo',
  slide: 'diapoxitiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} de ${total}` : `${index} de ${total}`),
  previous: 'Diapoxitiva precedente',
  next: 'Diapoxitiva pròscima',
  play: 'Avviâ a presentaçion automatica',
  pause: 'Fermâ a presentaçion automatica',
  indicators: 'Çerne a diapoxitiva da mostrâ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapoxitiva ${index}: ${label}` : `Diapoxitiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bara laterale',
  toggle: 'Mostrâ ò asconde a bara laterale',
  collapse: 'Comprimme a bara laterale',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opçionale',
  invalid: 'Erô',
  completed: 'Completou',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Scorrî e schede inderê',
  scrollForward: 'Scorrî e schede avanti',
  moreTabs: 'Atre schede',
  close: 'Særâ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Atro',
  scrollBack: 'Scorrî inderê',
  scrollForward: 'Scorrî avanti',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Caregamento…',
  loadError: 'Caregamento fallio',
  retry: 'Provâ torna',
  rename: 'Rinominâ: {label}',
  moved: { '=1': 'Mesciou: {label}', one: '{count} elemento mesciou', other: '{count} elementi mesciæ' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Prinçipale',
});
