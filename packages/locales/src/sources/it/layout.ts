// it text of the @salmonui/layout families (see ../it.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Copia',
  copied: 'Copiato',
  expand: 'Espandi',
  collapse: 'Comprimi',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nessun dato',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Ridimensiona',
  collapsePane: 'Comprimi',
  expandPane: 'Espandi',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'pannello',
  instructions: 'Premi Invio o la barra spaziatrice per prendere il pannello. I tasti freccia lo spostano, Maiusc con i tasti freccia lo ridimensiona, Invio o la barra spaziatrice lo rilascia, Esc annulla.',
  grabbed: 'Pannello preso: {label}, riga {row}, colonna {column}.',
  moved: 'Pannello spostato: {label}, riga {row}, colonna {column}.',
  resized: 'Pannello ridimensionato: {label}, {width} per {height}.',
  dropped: 'Pannello rilasciato: {label}, riga {row}, colonna {column}.',
  cancelled: 'Pannello riportato alla posizione iniziale: {label}, riga {row}, colonna {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Anteprima',
  close: 'Chiudi',
  previous: 'Indietro',
  next: 'Avanti',
  zoomIn: 'Zoom avanti',
  zoomOut: 'Zoom indietro',
  rotateLeft: 'Ruota a sinistra',
  rotateRight: 'Ruota a destra',
  flipHorizontal: 'Capovolgi orizzontalmente',
  flipVertical: 'Capovolgi verticalmente',
  reset: 'Reimposta',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Successo',
  error: 'Errore',
  info: 'Informazioni',
  warning: 'Avviso',
  notFound: 'Pagina non trovata',
  forbidden: 'Accesso negato',
  serverError: 'Errore del server',
});
