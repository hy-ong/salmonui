// Norwegian Nynorsk text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopier',
  copied: 'Kopiert',
  expand: 'Fald ut',
  collapse: 'Fald saman',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ingen data',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Endre storleik',
  collapsePane: 'Fald saman',
  expandPane: 'Fald ut',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Trykk Enter eller mellomrom for å ta opp panelet. Flytt det med piltastane, endre storleiken med Shift og piltastane, slepp det med Enter eller mellomrom, og avbryt med Escape.',
  grabbed: 'Teke opp: {label}. Rad {row}, kolonne {column}.',
  moved: '{label} er flytta til rad {row}, kolonne {column}.',
  resized: '{label}: Storleiken er endra til {width} × {height}.',
  dropped: 'Sleppt: {label}. Rad {row}, kolonne {column}.',
  cancelled: '{label} er flytta tilbake til rad {row}, kolonne {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Førehandsvising',
  close: 'Lukk',
  previous: 'Førre',
  next: 'Neste',
  zoomIn: 'Zoom inn',
  zoomOut: 'Zoom ut',
  rotateLeft: 'Roter til venstre',
  rotateRight: 'Roter til høgre',
  flipHorizontal: 'Spegle vassrett',
  flipVertical: 'Spegle loddrett',
  reset: 'Nullstill',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Vellykka',
  error: 'Feil',
  info: 'Informasjon',
  warning: 'Åtvaring',
  notFound: 'Fann ikkje sida',
  forbidden: 'Tilgang nekta',
  serverError: 'Tenarfeil',
});
