// Serbian (Latin, Ekavian) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nema podataka',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Promeni veličinu',
  collapsePane: 'Skupi',
  expandPane: 'Proširi',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions:
    'Pritisnite Enter ili razmak da biste podigli panel. Strelice ga pomeraju, Shift sa strelicama mu menja veličinu, Enter ili razmak ga spušta, a Escape otkazuje radnju.',
  grabbed: '{label}: podignuto, red {row}, kolona {column}.',
  moved: '{label}: pomereno, red {row}, kolona {column}.',
  resized: '{label}: nova veličina je {width} × {height}.',
  dropped: '{label}: spušteno, red {row}, kolona {column}.',
  cancelled: '{label}: vraćeno, red {row}, kolona {column}.',
});
