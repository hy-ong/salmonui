// it text of the @salmonui/navigation families (see ../it.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginazione',
  firstPage: 'Prima pagina',
  previousPage: 'Pagina precedente',
  nextPage: 'Pagina successiva',
  lastPage: 'Ultima pagina',
  previousPages: 'Pagine precedenti',
  nextPages: 'Pagine successive',
  pageButton: 'Pagina {page}',
  pageLabel: '',
  pagerInfo: 'Pagina {page} di {pageCount}',
  pagerInfoUnknown: 'Pagina {page}',
  pagerItems: { one: '({count} elemento)', many: '({count} di elementi)', other: '({count} elementi)' },
  pageSize: 'Elementi per pagina',
  allItems: 'Tutti',
  goToPage: 'Vai alla pagina',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Percorso di navigazione',
  ellipsis: 'Mostra elementi nascosti del percorso',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carosello',
  slide: 'diapositiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} di ${total}` : `${index} di ${total}`),
  previous: 'Diapositiva precedente',
  next: 'Diapositiva successiva',
  play: 'Avvia riproduzione automatica',
  pause: 'Interrompi riproduzione automatica',
  indicators: 'Scegli la diapositiva da visualizzare',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositiva ${index}: ${label}` : `Diapositiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barra laterale',
  toggle: 'Mostra/nascondi barra laterale',
  collapse: 'Comprimi barra laterale',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Facoltativo',
  invalid: 'Errore',
  completed: 'Completato',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Scorri le schede indietro',
  scrollForward: 'Scorri le schede avanti',
  moreTabs: 'Altre schede',
  close: 'Chiudi',
  addTab: 'Aggiungi scheda',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Altro',
  scrollBack: 'Scorri indietro',
  scrollForward: 'Scorri avanti',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Caricamento in corso…',
  loadError: 'Caricamento non riuscito',
  retry: 'Riprova',
  rename: 'Rinomina {label}',
  moved: { one: 'Spostamento completato: {label}', many: '{count} di elementi spostati', other: '{count} elementi spostati' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menu principale',
});
