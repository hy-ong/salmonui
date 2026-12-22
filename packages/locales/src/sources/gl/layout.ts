// Galician text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Copiar',
  copied: 'Copiado',
  expand: 'Expandir',
  collapse: 'Contraer',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Non hai datos',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Cambiar o tamaño',
  collapsePane: 'Contraer',
  expandPane: 'Expandir',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions:
    'Prema Intro ou Espazo para coller o panel. As teclas de frecha móveno, Maiús coas teclas de frecha cambia o seu tamaño, Intro ou Espazo sóltao e Esc cancela a acción.',
  grabbed: '{label}: panel collido na fila {row}, columna {column}.',
  moved: '{label}: panel movido á fila {row}, columna {column}.',
  resized: '{label}: novo tamaño do panel, {width} × {height}.',
  dropped: '{label}: panel solto na fila {row}, columna {column}.',
  cancelled: '{label}: panel devolto á fila {row}, columna {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Vista previa',
  close: 'Pechar',
  previous: 'Anterior',
  next: 'Seguinte',
  zoomIn: 'Achegar',
  zoomOut: 'Afastar',
  rotateLeft: 'Xirar á esquerda',
  rotateRight: 'Xirar á dereita',
  flipHorizontal: 'Voltear horizontalmente',
  flipVertical: 'Voltear verticalmente',
  reset: 'Restablecer',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Éxito',
  error: 'Erro',
  info: 'Información',
  warning: 'Aviso',
  notFound: 'Non se atopou a páxina',
  forbidden: 'Acceso denegado',
  serverError: 'Erro do servidor',
});
