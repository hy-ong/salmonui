// Irish text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Cóipeáil',
  copied: 'Cóipeáilte',
  expand: 'Leathnaigh',
  collapse: 'Laghdaigh',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Níl aon sonraí ann',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Athraigh an méid',
  collapsePane: 'Laghdaigh',
  expandPane: 'Leathnaigh',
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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Réamhamharc',
  close: 'Dún',
  previous: 'Siar',
  next: 'Ar aghaidh',
  zoomIn: 'Zúmáil isteach',
  zoomOut: 'Zúmáil amach',
  rotateLeft: 'Rothlaigh ar clé',
  rotateRight: 'Rothlaigh ar dheis',
  flipHorizontal: 'Smeach go cothrománach',
  flipVertical: 'Smeach go hingearach',
  reset: 'Athshocraigh',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Rath',
  error: 'Earráid',
  info: 'Faisnéis',
  warning: 'Rabhadh',
  notFound: 'Níor aimsíodh an leathanach',
  forbidden: 'Rochtain diúltaithe',
  serverError: 'Earráid freastalaí',
});
