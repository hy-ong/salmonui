// es text of the @salmonui/navigation families (see ../es.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginación',
  firstPage: 'Primera página',
  previousPage: 'Página anterior',
  nextPage: 'Página siguiente',
  lastPage: 'Última página',
  previousPages: 'Páginas anteriores',
  nextPages: 'Páginas siguientes',
  pageButton: 'Página {page}',
  pageLabel: '',
  pagerInfo: 'Página {page} de {pageCount}',
  pagerInfoUnknown: 'Página {page}',
  pagerItems: { one: '({count} elemento)', many: '({count} de elementos)', other: '({count} elementos)' },
  pageSize: 'Elementos por página',
  allItems: 'Todos',
  goToPage: 'Ir a la página',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Ruta de navegación',
  ellipsis: 'Mostrar elementos ocultos de la ruta',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carrusel',
  slide: 'diapositiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} de ${total}` : `${index} de ${total}`),
  previous: 'Diapositiva anterior',
  next: 'Diapositiva siguiente',
  play: 'Iniciar la reproducción automática',
  pause: 'Detener la reproducción automática',
  indicators: 'Elegir la diapositiva que se mostrará',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositiva ${index}: ${label}` : `Diapositiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barra lateral',
  toggle: 'Mostrar u ocultar la barra lateral',
  collapse: 'Contraer la barra lateral',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opcional',
  invalid: 'Error',
  completed: 'Completado',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Desplazar las pestañas hacia atrás',
  scrollForward: 'Desplazar las pestañas hacia adelante',
  moreTabs: 'Más pestañas',
  close: 'Cerrar',
  addTab: 'Añadir pestaña',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Más',
  scrollBack: 'Desplazar hacia atrás',
  scrollForward: 'Desplazar hacia adelante',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Cargando…',
  loadError: 'Error al cargar',
  retry: 'Reintentar',
  rename: 'Cambiar nombre: {label}',
  moved: { one: 'Elemento movido: {label}', many: '{count} de elementos movidos', other: '{count} elementos movidos' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menú principal',
});
