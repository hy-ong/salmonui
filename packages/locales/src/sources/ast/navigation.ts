// Asturian text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paxinación',
  firstPage: 'Primer páxina',
  previousPage: 'Páxina anterior',
  nextPage: 'Páxina siguiente',
  lastPage: 'Última páxina',
  previousPages: 'Páxines anteriores',
  nextPages: 'Páxines siguientes',
  pageButton: 'Páxina {page}',
  pageLabel: '',
  pagerInfo: 'Páxina {page} de {pageCount}',
  pagerInfoUnknown: 'Páxina {page}',
  pagerItems: { one: '({count} elementu)', other: '({count} elementos)' },
  pageSize: 'Elementos por páxina',
  allItems: 'Too',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Ruta de navegación',
  ellipsis: 'Amosar los elementos anubríos de la ruta',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carrusel',
  slide: 'diapositiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} de ${total}` : `${index} de ${total}`),
  previous: 'Diapositiva anterior',
  next: 'Diapositiva siguiente',
  play: 'Aniciar la presentación automática',
  pause: 'Parar la presentación automática',
  indicators: 'Escoyer la diapositiva a amosar',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositiva ${index}: ${label}` : `Diapositiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barra llateral',
  toggle: 'Amosar o anubrir la barra llateral',
  collapse: 'Recoyer la barra llateral',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opcional',
  invalid: 'Fallu',
  completed: 'Completáu',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Desplazar les llingüetes p’atrás',
  scrollForward: 'Desplazar les llingüetes p’alantre',
  moreTabs: 'Más llingüetes',
  close: 'Zarrar',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Más',
  scrollBack: 'Desplazar p’atrás',
  scrollForward: 'Desplazar p’alantre',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Cargando…',
  loadError: 'Nun se pudo cargar',
  retry: 'Tentar de nueves',
  rename: 'Renomar {label}',
  moved: { '=1': 'Movióse {label}', one: 'Movióse {count} elementu', other: 'Moviéronse {count} elementos' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Principal',
});
