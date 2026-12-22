// Lithuanian text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopijuoti',
  copied: 'Nukopijuota',
  expand: 'Išskleisti',
  collapse: 'Suskleisti',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Duomenų nėra',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Keisti dydį',
  collapsePane: 'Suskleisti',
  expandPane: 'Išskleisti',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'skydelis',
  instructions: 'Paspauskite „Enter“ arba tarpo klavišą, kad paimtumėte skydelį. Rodyklių klavišais jis perkeliamas, „Shift“ ir rodyklių klavišais keičiamas jo dydis, „Enter“ arba tarpo klavišu padedamas, „Escape“ klavišu atšaukiama.',
  grabbed: 'Paimta: {label}, {row} eilutė, {column} stulpelis.',
  moved: 'Perkelta: {label}, {row} eilutė, {column} stulpelis.',
  resized: 'Pakeistas dydis: {label}, {width} × {height}.',
  dropped: 'Padėta: {label}, {row} eilutė, {column} stulpelis.',
  cancelled: 'Grąžinta: {label}, {row} eilutė, {column} stulpelis.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Peržiūra',
  close: 'Uždaryti',
  previous: 'Ankstesnis',
  next: 'Kitas',
  zoomIn: 'Artinti',
  zoomOut: 'Tolinti',
  rotateLeft: 'Pasukti kairėn',
  rotateRight: 'Pasukti dešinėn',
  flipHorizontal: 'Apversti horizontaliai',
  flipVertical: 'Apversti vertikaliai',
  reset: 'Atkurti',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Sėkmė',
  error: 'Klaida',
  info: 'Informacija',
  warning: 'Įspėjimas',
  notFound: 'Puslapis nerastas',
  forbidden: 'Prieiga uždrausta',
  serverError: 'Serverio klaida',
});
