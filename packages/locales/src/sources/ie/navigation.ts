// Interlingue (Occidental) text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigation de págines',
  firstPage: 'Prim págine',
  previousPage: 'Págine precedent',
  nextPage: 'Págine sequent',
  lastPage: 'Ultim págine',
  previousPages: 'Págines precedent',
  nextPages: 'Págines sequent',
  pageButton: 'Págine {page}',
  pageLabel: '',
  pagerInfo: '{page} de {pageCount} págines',
  pagerInfoUnknown: 'Págine {page}',
  pagerItems: { one: '({count} element)', other: '({count} elementes)' },
  pageSize: 'Elementes per págine',
  allItems: 'Omni',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Rute de navigation',
  ellipsis: 'Monstrar li celat nivelles',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carusel',
  slide: 'diapositive',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} de ${total}` : `${index} de ${total}`),
  previous: 'Diapositive precedent',
  next: 'Diapositive sequent',
  play: 'Comensar li presentation automatic',
  pause: 'Haltar li presentation automatic',
  indicators: 'Selecter li diapositive a monstrar',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositive ${index}: ${label}` : `Diapositive ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barre lateral',
  toggle: 'Monstrar o celar li barre lateral',
  collapse: 'Plicar li barre lateral',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Facultativ',
  invalid: 'Errore',
  completed: 'Completat',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rular li tabes retro',
  scrollForward: 'Rular li tabes avan',
  moreTabs: 'Plu tabes',
  close: 'Cluder',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Plu',
  scrollBack: 'Rular retro',
  scrollForward: 'Rular avan',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Cargante…',
  loadError: 'Cargation fallit',
  retry: 'Provar denov',
  rename: 'Renominar {label}',
  moved: { one: '{label} movet', other: '{label} movet' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Principal',
});
