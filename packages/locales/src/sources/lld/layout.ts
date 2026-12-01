// Ladin (Val Badia, the variety of the CLDR lld data) text of the
// @salmonui/layout families. Panel names stand after a colon.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Mudé la grandeza',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'pannel',
  instructions: 'Enter o Spazio: tó sö le pannel. Fleches: sposté. Shift y fleches: mudé la grandeza. Enter o Spazio: lascé jö. Esc: anulé.',
  grabbed: 'Tut sö: {label}, riga {row}, colona {column}.',
  moved: 'Sposté: {label}, riga {row}, colona {column}.',
  resized: 'Grandeza nöia: {label}, {width} × {height}.',
  dropped: 'Lascé jö: {label}, riga {row}, colona {column}.',
  cancelled: 'Anulé: {label} é tornè ala riga {row}, colona {column}.',
});
