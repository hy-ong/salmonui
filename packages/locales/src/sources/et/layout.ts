// Estonian text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopeeri',
  copied: 'Kopeeritud',
  expand: 'Laienda',
  collapse: 'Ahenda',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Andmeid pole',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Muuda suurust',
  collapsePane: 'Ahenda',
  expandPane: 'Laienda',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'paneel',
  instructions: 'Paneeli haaramiseks vajutage sisestusklahvi või tühikut. Nooleklahvid teisaldavad paneeli, tõstuklahv koos nooleklahvidega muudab selle suurust, sisestusklahv või tühik asetab paneeli kohale, paoklahv loobub.',
  grabbed: 'Haaratud: {label}, rida {row}, veerg {column}.',
  moved: 'Teisaldatud: {label}, rida {row}, veerg {column}.',
  resized: 'Suurus muudetud: {label}, {width} × {height}.',
  dropped: 'Kohale asetatud: {label}, rida {row}, veerg {column}.',
  cancelled: 'Algsesse kohta viidud: {label}, rida {row}, veerg {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Eelvaade',
  close: 'Sule',
  previous: 'Eelmine',
  next: 'Järgmine',
  zoomIn: 'Suurenda',
  zoomOut: 'Vähenda',
  rotateLeft: 'Pööra vasakule',
  rotateRight: 'Pööra paremale',
  flipHorizontal: 'Peegelda horisontaalselt',
  flipVertical: 'Peegelda vertikaalselt',
  reset: 'Lähtesta',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Õnnestumine',
  error: 'Viga',
  info: 'Teave',
  warning: 'Hoiatus',
  notFound: 'Lehte ei leitud',
  forbidden: 'Juurdepääs keelatud',
  serverError: 'Serveri viga',
});
