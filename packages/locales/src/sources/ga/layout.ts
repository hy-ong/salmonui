// Irish text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Cóipeáil',
  copied: 'Cóipeáilte',
  expand: 'Leathnaigh',
  collapse: 'Laghdaigh',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Athraigh an méid',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'painéal',
  instructions: 'Brúigh Enter nó Spás chun an painéal a phiocadh suas. Bogann na saigheadeochracha é, athraíonn Shift agus na saigheadeochracha a mhéid, scaoileann Enter nó Spás é, cealaíonn Escape an gníomh.',
  grabbed: 'Piocadh suas {label}: ró {row}, colún {column}.',
  moved: 'Bogadh {label}: ró {row}, colún {column}.',
  resized: 'Athraíodh méid: {label}, {width} × {height}.',
  dropped: 'Scaoileadh {label}: ró {row}, colún {column}.',
  cancelled: 'Cuireadh {label} ar ais: ró {row}, colún {column}.',
});
