// Friulian text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginazion',
  firstPage: 'Prime pagjine',
  previousPage: 'Pagjine precedente',
  nextPage: 'Pagjine sucessive',
  lastPage: 'Ultime pagjine',
  previousPages: 'Pagjinis precedentis',
  nextPages: 'Pagjinis sucessivis',
  pageButton: 'Pagjine {page}',
  pageLabel: '',
  pagerInfo: 'Pagjine {page} di {pageCount}',
  pagerInfoUnknown: 'Pagjine {page}',
  pagerItems: { one: '(1 element)', other: '({count} elements)' },
  pageSize: 'Elements par pagjine',
  allItems: 'Ducj',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Percors di navigazion',
  ellipsis: 'Mostre i elements platâts',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carosel',
  slide: 'diapositive',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} di ${total}` : `${index} di ${total}`),
  previous: 'Diapositive precedente',
  next: 'Diapositive sucessive',
  play: 'Invie la presentazion automatiche',
  pause: 'Ferme la presentazion automatiche',
  indicators: 'Sielç la diapositive di mostrâ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositive ${index}: ${label}` : `Diapositive ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Sbare laterâl',
  toggle: 'Mostre o plate la sbare laterâl',
  collapse: 'Siere la sbare laterâl',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Facoltatîf',
  invalid: 'Erôr',
  completed: 'Completât',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Scor lis schedis indaûr',
  scrollForward: 'Scor lis schedis indenant',
  moreTabs: 'Altris schedis',
  close: 'Siere',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Altri',
  scrollBack: 'Scor indaûr',
  scrollForward: 'Scor indenant',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Daûr a cjariâ…',
  loadError: 'Cjariament falît',
  retry: 'Torne prove',
  rename: 'Cambie non: {label}',
  moved: { '=1': 'Spostât: {label}', one: '{count} element spostât', other: '{count} elements spostâts' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Principâl',
});
