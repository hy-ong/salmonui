// Friulian text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Cambie dimension',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Frache Invio o Spazi par cjapâ sù il panel. Lis frecis a movin il panel, Maiusc cu lis frecis al cambie la dimension, Invio o Spazi a pojin il panel, Esc al anule.',
  grabbed: '{label}: panel cjapât sù te rie {row}, colone {column}.',
  moved: '{label}: panel spostât te rie {row}, colone {column}.',
  resized: '{label}: gnove dimension {width} × {height}.',
  dropped: '{label}: panel pojât te rie {row}, colone {column}.',
  cancelled: '{label}: panel tornât te rie {row}, colone {column}.',
});
