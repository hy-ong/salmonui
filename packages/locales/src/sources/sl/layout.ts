// Slovenian text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ni podatkov',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Spremeni velikost',
  collapsePane: 'Strni',
  expandPane: 'Razširi',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'plošča',
  instructions:
    'Za prijem plošče pritisnite tipko Enter ali preslednico. Smerne tipke jo premikajo, Shift s smernimi tipkami spreminja njeno velikost, Enter ali preslednica jo spusti, tipka Escape pa prekliče dejanje.',
  grabbed: 'Prijeto: {label}, vrstica {row}, stolpec {column}.',
  moved: 'Premaknjeno: {label}, vrstica {row}, stolpec {column}.',
  resized: 'Spremenjena velikost: {label}, {width} × {height}.',
  dropped: 'Spuščeno: {label}, vrstica {row}, stolpec {column}.',
  cancelled: 'Vrnjeno: {label}, vrstica {row}, stolpec {column}.',
});
