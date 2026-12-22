// Latvian text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nav datu',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Mainīt izmērus',
  collapsePane: 'Sakļaut',
  expandPane: 'Izvērst',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panelis',
  instructions:
    'Lai satvertu paneli, nospiediet taustiņu Enter vai atstarpes taustiņu. Bulttaustiņi to pārvieto, Shift kopā ar bulttaustiņiem maina izmērus, Enter vai atstarpes taustiņš to nomet, Escape atceļ darbību.',
  grabbed: 'Satverts: {label}. Rinda: {row}, kolonna: {column}.',
  moved: 'Pārvietots: {label}. Rinda: {row}, kolonna: {column}.',
  resized: '{label}: jaunais izmērs ir {width} × {height}.',
  dropped: 'Nomests: {label}. Rinda: {row}, kolonna: {column}.',
  cancelled: 'Atgriezts sākotnējā vietā: {label}. Rinda: {row}, kolonna: {column}.',
});
