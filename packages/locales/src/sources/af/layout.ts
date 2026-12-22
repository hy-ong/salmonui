// Afrikaans text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopieer',
  copied: 'Gekopieer',
  expand: 'Vou uit',
  collapse: 'Vou in',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Verander grootte',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'paneel',
  instructions: 'Druk Enter of die spasiebalk om die paneel op te tel. Pyltjiesleutels skuif dit, Shift met die pyltjiesleutels verander die grootte, Enter of die spasiebalk sit dit neer, Escape kanselleer.',
  grabbed: '{label} opgetel by ry {row}, kolom {column}.',
  moved: '{label} geskuif na ry {row}, kolom {column}.',
  resized: 'Grootte van {label} verander na {width} by {height}.',
  dropped: '{label} neergesit by ry {row}, kolom {column}.',
  cancelled: '{label} teruggeplaas by ry {row}, kolom {column}.',
});
