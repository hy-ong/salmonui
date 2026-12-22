// Somali text of the @salmonui/layout families. Panel names stand before a
// colon: they take no article and no focus particle.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Koobiyee',
  copied: 'Waa la koobiyeeyay',
  expand: 'Fidi',
  collapse: 'Laab',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Cabbirka beddel',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'guddi',
  instructions:
    'Riix Enter ama Space si aad guddiga u qaaddo. Ku dhaqaaji furayaasha fallaaraha, cabbirka ku beddel Shift iyo furayaasha fallaaraha, ku dhig Enter ama Space, ku baaji Escape.',
  grabbed: '{label}: waa la qaaday, safka {row}, tiirka {column}.',
  moved: '{label}: waa la dhaqaajiyay, safka {row}, tiirka {column}.',
  resized: '{label}: cabbirka cusub waa {width} × {height}.',
  dropped: '{label}: waa la dhigay, safka {row}, tiirka {column}.',
  cancelled: '{label}: waa la celiyay, safka {row}, tiirka {column}.',
});
