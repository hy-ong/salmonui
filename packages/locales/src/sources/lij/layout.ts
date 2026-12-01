// Ligurian (Genoese, official spelling of the Académia Ligùstica do Brénno)
// text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Cangiâ a dimenscion',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panello',
  instructions:
    'Sciacca Enter ò Spaçio pe piggiâ o panello. E freccie o mescian, Maiuscole co-e freccie ghe cangia a dimenscion, Enter ò Spaçio o lascian, Esc o anulla.',
  grabbed: 'Piggiou: {label}, riga {row}, colonna {column}.',
  moved: 'Mesciou: {label}, riga {row}, colonna {column}.',
  resized: 'Dimenscion cangiâ: {label}, {width} × {height}.',
  dropped: 'Lasciou: {label}, riga {row}, colonna {column}.',
  cancelled: 'Tornou inderê: {label}, riga {row}, colonna {column}.',
});
