// Catalan text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginació',
  firstPage: 'Primera pàgina',
  previousPage: 'Pàgina anterior',
  nextPage: 'Pàgina següent',
  lastPage: 'Darrera pàgina',
  previousPages: 'Pàgines anteriors',
  nextPages: 'Pàgines següents',
  pageButton: 'Pàgina {page}',
  pageLabel: '',
  pagerInfo: 'Pàgina {page} de {pageCount}',
  pagerInfoUnknown: 'Pàgina {page}',
  pagerItems: { one: '(1 element)', many: '({count} d’elements)', other: '({count} elements)' },
  pageSize: 'Elements per pàgina',
  allItems: 'Tots',
  goToPage: 'Ves a la pàgina',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Ruta de navegació',
  ellipsis: 'Mostra els elements ocults de la ruta',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carrusel',
  slide: 'diapositiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} de ${total}` : `${index} de ${total}`),
  previous: 'Diapositiva anterior',
  next: 'Diapositiva següent',
  play: 'Inicia la presentació automàtica',
  pause: 'Atura la presentació automàtica',
  indicators: 'Trieu la diapositiva que voleu mostrar',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositiva ${index}: ${label}` : `Diapositiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barra lateral',
  toggle: 'Mostra o amaga la barra lateral',
  collapse: 'Replega la barra lateral',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opcional',
  invalid: 'Error',
  completed: 'Completat',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Desplaça les pestanyes enrere',
  scrollForward: 'Desplaça les pestanyes endavant',
  moreTabs: 'Més pestanyes',
  close: 'Tanca',
  addTab: 'Afegeix una pestanya',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Més',
  scrollBack: 'Desplaça enrere',
  scrollForward: 'Desplaça endavant',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'S’està carregant…',
  loadError: 'No s’ha pogut carregar',
  retry: 'Torna-ho a provar',
  rename: 'Canvia el nom: {label}',
  moved: { one: 'S’ha mogut: {label}', many: 'S’han mogut {count} d’elements', other: 'S’han mogut {count} elements' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Principal',
});
