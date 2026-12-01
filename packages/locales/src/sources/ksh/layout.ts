// Kölsch (Colognian, Akademie för uns kölsche Sproch spelling) text of the
// @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Jröße ändere',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Feld',
  instructions: 'Met Enter oder Leertaste nimmps de dat Feld op. De Feiltaste verschuuve et, Shift met de Feiltaste ändert de Jröße, Enter oder Leertaste läät et av, Esc brich av.',
  grabbed: '{label} opjenomme: Reih {row}, Spalt {column}.',
  moved: '{label} verschovve: Reih {row}, Spalt {column}.',
  resized: '{label}: Jröße jetz {width} × {height}.',
  dropped: '{label} avjelaat: Reih {row}, Spalt {column}.',
  cancelled: '{label} widder zoröck: Reih {row}, Spalt {column}.',
});
