// Occitan (Languedocien standard) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Redimensionar',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panèl',
  instructions:
    'Quichatz Entrada o Espaci per agantar lo panèl. Las sagetas lo desplaçan, Maj amb las sagetas lo redimensiona, Entrada o Espaci lo depausa, Escapar anulla.',
  grabbed: '{label}: agantat a la linha {row}, colomna {column}.',
  moved: '{label}: desplaçat a la linha {row}, colomna {column}.',
  resized: '{label}: redimensionat a {width} × {height}.',
  dropped: '{label}: depausat a la linha {row}, colomna {column}.',
  cancelled: '{label}: tornat a la linha {row}, colomna {column}.',
});
