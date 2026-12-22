// nl text of the @salmonui/layout families (see ../nl.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopiëren',
  copied: 'Gekopieerd',
  expand: 'Uitvouwen',
  collapse: 'Samenvouwen',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Formaat wijzigen',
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
