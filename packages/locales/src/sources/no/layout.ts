// Norwegian (Bokmål) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopier',
  copied: 'Kopiert',
  expand: 'Fold ut',
  collapse: 'Fold sammen',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ingen data',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Endre størrelse',
  collapsePane: 'Fold sammen',
  expandPane: 'Fold ut',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Trykk på Enter eller mellomrom for å plukke opp panelet. Piltastene flytter det, Shift med piltastene endrer størrelsen, Enter eller mellomrom slipper det, og Escape avbryter.',
  grabbed: '{label} er plukket opp fra rad {row}, kolonne {column}.',
  moved: '{label} er flyttet til rad {row}, kolonne {column}.',
  resized: 'Størrelsen på {label} er endret til {width} ganger {height}.',
  dropped: '{label} er sluppet på rad {row}, kolonne {column}.',
  cancelled: '{label} er tilbake på rad {row}, kolonne {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Forhåndsvisning',
  close: 'Lukk',
  previous: 'Forrige',
  next: 'Neste',
  zoomIn: 'Zoom inn',
  zoomOut: 'Zoom ut',
  rotateLeft: 'Roter mot venstre',
  rotateRight: 'Roter mot høyre',
  flipHorizontal: 'Speilvend vannrett',
  flipVertical: 'Speilvend loddrett',
  reset: 'Tilbakestill',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Vellykket',
  error: 'Feil',
  info: 'Informasjon',
  warning: 'Advarsel',
  notFound: 'Siden ble ikke funnet',
  forbidden: 'Ingen tilgang',
  serverError: 'Serverfeil',
});
