// Venetian text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Canbia grandesa',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'quadro',
  instructions: 'Struca Enter o Spasio par tòr su el quadro. Le frece le lo sposta, Shift co le frece el ghe canbia grandesa, Enter o Spasio lo mola, Esc anula.',
  grabbed: '{label} tolto su a la riga {row}, colona {column}.',
  moved: '{label} spostà a la riga {row}, colona {column}.',
  resized: 'Grandesa nova de {label}: {width} × {height}.',
  dropped: '{label} molà a la riga {row}, colona {column}.',
  cancelled: '{label} tornà a la riga {row}, colona {column}.',
});
