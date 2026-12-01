// Piedmontese text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Cambié dimension',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'riquàder',
  instructions: 'Sgnaché Invio o Spassi për pijé ël riquàder. Le frecie a lo bogio, Majùscol con le frecie a-j cambia la dimension, Invio o Spassi a lo molo, Esc a anula.',
  grabbed: '{label} pijà a la riga {row}, colòna {column}.',
  moved: '{label} bogià a la riga {row}, colòna {column}.',
  resized: '{label}: dimension neuva {width} × {height}.',
  dropped: '{label} molà a la riga {row}, colòna {column}.',
  cancelled: '{label} tornà a la riga {row}, colòna {column}.',
});
