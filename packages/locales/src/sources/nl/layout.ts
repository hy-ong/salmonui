// nl text of the @salmonui/layout families (see ../nl.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopiëren',
  copied: 'Gekopieerd',
  expand: 'Uitvouwen',
  collapse: 'Samenvouwen',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Geen gegevens',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Formaat wijzigen',
  collapsePane: 'Samenvouwen',
  expandPane: 'Uitvouwen',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'paneel',
  instructions: 'Druk op Enter of de spatiebalk om het paneel op te pakken. Verplaats het met de pijltoetsen, wijzig het formaat met Shift en de pijltoetsen, zet het neer met Enter of de spatiebalk en annuleer met Esc.',
  grabbed: '{label}: paneel opgepakt op rij {row}, kolom {column}.',
  moved: '{label}: paneel verplaatst naar rij {row}, kolom {column}.',
  resized: '{label}: formaat van paneel gewijzigd in {width} bij {height}.',
  dropped: '{label}: paneel neergezet op rij {row}, kolom {column}.',
  cancelled: '{label}: paneel teruggezet op rij {row}, kolom {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Voorbeeld',
  close: 'Sluiten',
  previous: 'Vorige',
  next: 'Volgende',
  zoomIn: 'Inzoomen',
  zoomOut: 'Uitzoomen',
  rotateLeft: 'Linksom draaien',
  rotateRight: 'Rechtsom draaien',
  flipHorizontal: 'Horizontaal spiegelen',
  flipVertical: 'Verticaal spiegelen',
  reset: 'Herstellen',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Geslaagd',
  error: 'Fout',
  info: 'Informatie',
  warning: 'Waarschuwing',
  notFound: 'Pagina niet gevonden',
  forbidden: 'Toegang geweigerd',
  serverError: 'Serverfout',
});
