// Croatian text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopiraj',
  copied: 'Kopirano',
  expand: 'Proširi',
  collapse: 'Sažmi',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nema podataka',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Promijeni veličinu',
  collapsePane: 'Sažmi',
  expandPane: 'Proširi',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ploča',
  instructions:
    'Pritisnite Enter ili razmaknicu da biste podigli ploču. Tipke sa strelicama premještaju je, Shift i tipke sa strelicama mijenjaju joj veličinu, Enter ili razmaknica ispuštaju je, a Escape otkazuje.',
  grabbed: '{label}: podignuto, redak {row}, stupac {column}.',
  moved: '{label}: premješteno, redak {row}, stupac {column}.',
  resized: '{label}: nova veličina {width} × {height}.',
  dropped: '{label}: ispušteno, redak {row}, stupac {column}.',
  cancelled: '{label}: vraćeno, redak {row}, stupac {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Pregled',
  close: 'Zatvori',
  previous: 'Prethodno',
  next: 'Sljedeće',
  zoomIn: 'Povećaj prikaz',
  zoomOut: 'Smanji prikaz',
  rotateLeft: 'Zakreni ulijevo',
  rotateRight: 'Zakreni udesno',
  flipHorizontal: 'Zrcali vodoravno',
  flipVertical: 'Zrcali okomito',
  reset: 'Vrati izvorno',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Uspjeh',
  error: 'Pogreška',
  info: 'Informacije',
  warning: 'Upozorenje',
  notFound: 'Stranica nije pronađena',
  forbidden: 'Pristup odbijen',
  serverError: 'Pogreška poslužitelja',
});
