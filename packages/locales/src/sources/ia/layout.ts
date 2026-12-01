// Interlingua text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Redimensionar',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'pannello',
  instructions:
    'Preme Entrar o Spatio pro prender le pannello. Le claves de flecha lo move, Majuscula con le claves de flecha lo redimensiona, Entrar o Spatio lo depone, Escappar cancella.',
  grabbed: '{label} prendite al linea {row}, columna {column}.',
  moved: '{label}: nove position al linea {row}, columna {column}.',
  resized: '{label}: nove dimension {width} × {height}.',
  dropped: '{label} deponite al linea {row}, columna {column}.',
  cancelled: '{label} retornate al linea {row}, columna {column}.',
});
