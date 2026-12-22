// Croatian text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopiraj',
  copied: 'Kopirano',
  expand: 'Proširi',
  collapse: 'Sažmi',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Promijeni veličinu',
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
