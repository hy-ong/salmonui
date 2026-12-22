// Afrikaans text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Geen data nie',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Verander grootte',
  collapsePane: 'Vou in',
  expandPane: 'Vou uit',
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
