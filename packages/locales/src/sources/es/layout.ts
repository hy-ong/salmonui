// es text of the @salmonui/layout families (see ../es.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Copiar',
  copied: 'Copiado',
  expand: 'Expandir',
  collapse: 'Contraer',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Cambiar tamaño',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Presione Enter o Espacio para levantar el panel. Las teclas de flecha lo mueven, Mayús con las teclas de flecha cambia su tamaño, Enter o Espacio lo suelta y Esc cancela.',
  grabbed: 'Panel levantado: {label}, fila {row}, columna {column}.',
  moved: 'Panel movido: {label}, fila {row}, columna {column}.',
  resized: 'Tamaño del panel cambiado: {label}, {width} por {height}.',
  dropped: 'Panel soltado: {label}, fila {row}, columna {column}.',
  cancelled: 'Panel devuelto a su posición: {label}, fila {row}, columna {column}.',
});
