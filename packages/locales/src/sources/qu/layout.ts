// Quechua text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kikinchay',
  copied: 'Kikinchasqa',
  expand: 'Mastay',
  collapse: 'Pataray',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Chikanninta hukchay',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panil',
  instructions: 'Panilta hapinapaq Enter utaq Space ñitiy. Wachi ñitinakuna kuyuchin, Shift ñitina wachi ñitinakunawan chikanninta hukchan, Enter utaq Space kacharin, Escape saqin.',
  grabbed: 'Hapisqa: {label}. Wachu {row}, kulumna {column}.',
  moved: 'Kuyuchisqa: {label}. Wachu {row}, kulumna {column}.',
  resized: 'Chikannin hukchasqa: {label}, {width} × {height}.',
  dropped: 'Kacharisqa: {label}. Wachu {row}, kulumna {column}.',
  cancelled: 'Kutichisqa: {label}. Wachu {row}, kulumna {column}.',
});
