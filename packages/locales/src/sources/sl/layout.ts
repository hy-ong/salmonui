// Slovenian text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopiraj',
  copied: 'Kopirano',
  expand: 'Razširi',
  collapse: 'Strni',
});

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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Predogled',
  close: 'Zapri',
  previous: 'Prejšnje',
  next: 'Naslednje',
  zoomIn: 'Povečaj',
  zoomOut: 'Pomanjšaj',
  rotateLeft: 'Zasukaj v levo',
  rotateRight: 'Zasukaj v desno',
  flipHorizontal: 'Prezrcali vodoravno',
  flipVertical: 'Prezrcali navpično',
  reset: 'Ponastavi',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Uspeh',
  error: 'Napaka',
  info: 'Informacije',
  warning: 'Opozorilo',
  notFound: 'Strani ni mogoče najti',
  forbidden: 'Dostop zavrnjen',
  serverError: 'Napaka strežnika',
});
