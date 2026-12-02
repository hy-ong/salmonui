// Sicilian text of the @salmonui/navigation families. The pager has its own
// plural formatter (no "=1"); Sicilian plural categories are one, many and
// other, and "many" (a million and up) puts "di" before the noun.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginazzioni',
  firstPage: 'Prima pàggina',
  previousPage: 'Pàggina pricidenti',
  nextPage: 'Pàggina pròssima',
  lastPage: 'Ùrtima pàggina',
  previousPages: 'Pàggini pricidenti',
  nextPages: 'Pàggini pròssimi',
  pageButton: 'Pàggina {page}',
  pageLabel: '',
  pagerInfo: '{page} di {pageCount} pàggini',
  pagerInfoUnknown: 'Pàggina {page}',
  pagerItems: { one: '({count} elementu)', many: '({count} di elementi)', other: '({count} elementi)' },
  pageSize: 'Elementi pi pàggina',
  allItems: 'Tutti',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Pircorsu',
  ellipsis: 'Ammustra i passi ammucciati',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carusellu',
  slide: 'diapusitiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} di ${total}` : `${index} di ${total}`),
  previous: 'Diapusitiva pricidenti',
  next: 'Diapusitiva pròssima',
  play: 'Accumenza a prisintazzioni automàtica',
  pause: 'Ferma a prisintazzioni automàtica',
  indicators: 'Scegghi a diapusitiva di ammustrari',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapusitiva ${index}: ${label}` : `Diapusitiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barra laterali',
  toggle: 'Ammustra o ammuccia a barra laterali',
  collapse: 'Stringi a barra laterali',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Facultativu',
  invalid: 'Erruri',
  completed: 'Cumplitatu',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Scurri i linguetti nnarrè',
  scrollForward: 'Scurri i linguetti avanti',
  moreTabs: 'Àutri linguetti',
  close: 'Chiùi',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Àutru',
  scrollBack: 'Scurri nnarrè',
  scrollForward: 'Scurri avanti',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Carricamentu…',
  loadError: 'Carricamentu fallutu',
  retry: 'Prova arrè',
  rename: 'Cancia nomu a {label}',
  // One item reads its name, more items read their number (as {label} too).
  moved: { one: 'Spustamentu: {label}', many: 'Spustamentu: {label}', other: 'Spustamentu: {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Principali',
});
