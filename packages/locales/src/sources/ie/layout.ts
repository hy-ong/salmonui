// Interlingue (Occidental) text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Changear li grandore',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panelle',
  instructions: 'Presse Enter o Spacie por levar li panelle. Li flechas move it, Shift con li flechas change su grandore, Enter o Spacie posa it, Escape anulla.',
  grabbed: '{label} levat in linea {row}, columne {column}.',
  moved: '{label} movet a linea {row}, columne {column}.',
  resized: 'Grandore de {label} changeat a {width} per {height}.',
  dropped: '{label} posat in linea {row}, columne {column}.',
  cancelled: '{label} retornat a linea {row}, columne {column}.',
});
