// Catalan text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Copia',
  copied: 'S’ha copiat',
  expand: 'Desplega',
  collapse: 'Replega',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Canvia la mida',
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
