// da text of the @salmonui/layout families (see ../da.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopiér',
  copied: 'Kopieret',
  expand: 'Udvid',
  collapse: 'Skjul',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ingen data',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Tilpas størrelse',
  collapsePane: 'Skjul',
  expandPane: 'Udvid',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Tryk på Enter eller mellemrumstasten for at tage fat i panelet. Piletasterne flytter det, Skift med piletasterne ændrer størrelsen, Enter eller mellemrumstasten slipper det, og Esc annullerer.',
  grabbed: '{label}: panelet er taget fra række {row}, kolonne {column}.',
  moved: '{label}: panelet er flyttet til række {row}, kolonne {column}.',
  resized: '{label}: panelets størrelse er ændret til {width} × {height}.',
  dropped: '{label}: panelet er placeret i række {row}, kolonne {column}.',
  cancelled: '{label}: panelet er flyttet tilbage til række {row}, kolonne {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Forhåndsvisning',
  close: 'Luk',
  previous: 'Forrige',
  next: 'Næste',
  zoomIn: 'Zoom ind',
  zoomOut: 'Zoom ud',
  rotateLeft: 'Rotér til venstre',
  rotateRight: 'Rotér til højre',
  flipHorizontal: 'Vend vandret',
  flipVertical: 'Vend lodret',
  reset: 'Nulstil',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Fuldført',
  error: 'Fejl',
  info: 'Information',
  warning: 'Advarsel',
  notFound: 'Siden blev ikke fundet',
  forbidden: 'Adgang nægtet',
  serverError: 'Serverfejl',
});
