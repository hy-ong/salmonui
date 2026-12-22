// Galician text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paxinación',
  firstPage: 'Primeira páxina',
  previousPage: 'Páxina anterior',
  nextPage: 'Páxina seguinte',
  lastPage: 'Última páxina',
  previousPages: 'Páxinas anteriores',
  nextPages: 'Páxinas seguintes',
  pageButton: 'Páxina {page}',
  pageLabel: '',
  pagerInfo: 'Páxina {page} de {pageCount}',
  pagerInfoUnknown: 'Páxina {page}',
  pagerItems: { one: '(1 elemento)', many: '({count} de elementos)', other: '({count} elementos)' },
  pageSize: 'Elementos por páxina',
  allItems: 'Todos',
  goToPage: 'Ir á páxina',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Ruta de navegación',
  ellipsis: 'Mostrar os niveis ocultos',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carrusel',
  slide: 'diapositiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} de ${total}` : `${index} de ${total}`),
  previous: 'Diapositiva anterior',
  next: 'Diapositiva seguinte',
  play: 'Iniciar a presentación automática',
  pause: 'Deter a presentación automática',
  indicators: 'Escoller a diapositiva que se mostra',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositiva ${index}: ${label}` : `Diapositiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barra lateral',
  toggle: 'Mostrar ou ocultar a barra lateral',
  collapse: 'Contraer a barra lateral',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opcional',
  invalid: 'Erro',
  completed: 'Completado',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Desprazar as lapelas cara atrás',
  scrollForward: 'Desprazar as lapelas cara adiante',
  moreTabs: 'Máis lapelas',
  close: 'Pechar',
  addTab: 'Engadir lapela',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Máis',
  scrollBack: 'Desprazar cara atrás',
  scrollForward: 'Desprazar cara adiante',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Cargando…',
  loadError: 'Non se puido cargar',
  retry: 'Tentar de novo',
  rename: 'Cambiar o nome: {label}',
  moved: { one: 'Moveuse {label}', many: 'Movéronse {count} de elementos', other: 'Movéronse {count} elementos' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menú principal',
});
