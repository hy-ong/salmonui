// Bosnian text of the @salmonui/layout families. Panel names may have any
// gender, so the announcements use "label: name".
import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nema podataka',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Promijeni veličinu',
  collapsePane: 'Sažmi',
  expandPane: 'Proširi',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Pritisnite Enter ili razmaknicu da podignete panel. Pomjerajte ga tasterima sa strelicama, a veličinu mijenjajte tasterom Shift i strelicama. Enter ili razmaknica spušta panel, a Escape otkazuje.',
  grabbed: 'Podignuto: {label}, red {row}, kolona {column}.',
  moved: 'Pomjereno: {label}, red {row}, kolona {column}.',
  resized: 'Promijenjena veličina: {label}, {width} × {height}.',
  dropped: 'Spušteno: {label}, red {row}, kolona {column}.',
  cancelled: 'Vraćeno: {label}, red {row}, kolona {column}.',
});
