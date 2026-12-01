// Lombard (Western Lombard, in the classical Milanese-based spelling of the
// CLDR lmo data) text of the @salmonui/layout families. Panel names stand
// after a colon.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Cambià la dimension',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'riquader',
  instructions: 'Enter o Spazi: ciapà su el riquader. Tast a frecia: spostà. Shift e tast a frecia: cambià la dimension. Enter o Spazi: lassà giò. Esc: annullà.',
  grabbed: 'Ciapaa su: {label}, riga {row}, colonna {column}.',
  moved: 'Spostaa: {label}, riga {row}, colonna {column}.',
  resized: 'Dimension noeuva: {label}, {width} × {height}.',
  dropped: 'Lassaa giò: {label}, riga {row}, colonna {column}.',
  cancelled: 'Annullaa: {label} l’è tornaa a la riga {row}, colonna {column}.',
});
