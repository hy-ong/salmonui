// Sicilian text of the @salmonui/layout families. Key names (Invio, Spazziu,
// Maiusc, Esc) are the ones on Italian keyboards.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Cancia grannizza',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'pannellu',
  instructions: 'Fracca Invio o Spazziu pi pigghiari u pannellu. I frecci u spòstanu, Maiusc cu i frecci ci cancia a grannizza, Invio o Spazziu u posa, Esc annulla.',
  grabbed: 'Pannellu {label} pigghiatu â riga {row}, culonna {column}.',
  moved: 'Pannellu {label} spustatu â riga {row}, culonna {column}.',
  resized: 'Pannellu {label}: grannizza {width} pi {height}.',
  dropped: 'Pannellu {label} pusatu â riga {row}, culonna {column}.',
  cancelled: 'Pannellu {label} turnatu â riga {row}, culonna {column}.',
});
