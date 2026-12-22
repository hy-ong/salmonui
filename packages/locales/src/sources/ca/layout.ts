// Catalan text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Copia',
  copied: 'S’ha copiat',
  expand: 'Desplega',
  collapse: 'Replega',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'No hi ha dades',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Canvia la mida',
  collapsePane: 'Replega',
  expandPane: 'Desplega',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'tauler',
  instructions: 'Premeu Retorn o Espai per agafar el tauler. Les tecles de fletxa el mouen, Maj amb les tecles de fletxa en canvia la mida, Retorn o Espai el deixa anar i Esc cancel·la l’operació.',
  grabbed: '{label}: agafat a la fila {row}, columna {column}.',
  moved: '{label}: mogut a la fila {row}, columna {column}.',
  resized: '{label}: nova mida {width} × {height}.',
  dropped: '{label}: deixat anar a la fila {row}, columna {column}.',
  cancelled: '{label}: retornat a la fila {row}, columna {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Previsualització',
  close: 'Tanca',
  previous: 'Anterior',
  next: 'Següent',
  zoomIn: 'Amplia',
  zoomOut: 'Redueix',
  rotateLeft: 'Gira a l’esquerra',
  rotateRight: 'Gira a la dreta',
  flipHorizontal: 'Capgira horitzontalment',
  flipVertical: 'Capgira verticalment',
  reset: 'Restableix',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Èxit',
  error: 'Error',
  info: 'Informació',
  warning: 'Avís',
  notFound: 'No s’ha trobat la pàgina',
  forbidden: 'Accés denegat',
  serverError: 'Error del servidor',
});
