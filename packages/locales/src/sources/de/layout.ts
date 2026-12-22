// de text of the @salmonui/layout families (see ../de.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopieren',
  copied: 'Kopiert',
  expand: 'Erweitern',
  collapse: 'Reduzieren',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Keine Daten',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Größe ändern',
  collapsePane: 'Reduzieren',
  expandPane: 'Erweitern',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bereich',
  instructions: 'Drücken Sie die Eingabetaste oder die Leertaste, um den Bereich aufzunehmen. Die Pfeiltasten verschieben ihn, Umschalt mit den Pfeiltasten ändert die Größe, die Eingabetaste oder die Leertaste legt ihn ab, Esc bricht den Vorgang ab.',
  grabbed: 'Bereich aufgenommen: {label}, Zeile {row}, Spalte {column}.',
  moved: 'Bereich verschoben: {label}, Zeile {row}, Spalte {column}.',
  resized: 'Bereichsgröße geändert: {label}, {width} mal {height}.',
  dropped: 'Bereich abgelegt: {label}, Zeile {row}, Spalte {column}.',
  cancelled: 'Bereich zurückgesetzt: {label}, Zeile {row}, Spalte {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Vorschau',
  close: 'Schließen',
  previous: 'Zurück',
  next: 'Weiter',
  zoomIn: 'Vergrößern',
  zoomOut: 'Verkleinern',
  rotateLeft: 'Nach links drehen',
  rotateRight: 'Nach rechts drehen',
  flipHorizontal: 'Horizontal spiegeln',
  flipVertical: 'Vertikal spiegeln',
  reset: 'Zurücksetzen',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Erfolg',
  error: 'Fehler',
  info: 'Information',
  warning: 'Warnung',
  notFound: 'Seite nicht gefunden',
  forbidden: 'Zugriff verweigert',
  serverError: 'Serverfehler',
});
