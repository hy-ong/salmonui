// Esperanto text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Ŝanĝi grandon',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panelo',
  instructions: 'Premu Enter aŭ la spacoklavon por preni la panelon. La sagoklavoj movas ĝin, Shift kun la sagoklavoj ŝanĝas ĝian grandon, Enter aŭ la spacoklavo demetas ĝin, Escape nuligas.',
  grabbed: '{label}: prenita ĉe vico {row}, kolumno {column}.',
  moved: '{label}: movita al vico {row}, kolumno {column}.',
  resized: '{label}: nova grando {width} × {height}.',
  dropped: '{label}: demetita ĉe vico {row}, kolumno {column}.',
  cancelled: '{label}: remetita al vico {row}, kolumno {column}.',
});
