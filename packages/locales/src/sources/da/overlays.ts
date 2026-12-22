// da text of the @salmonui/overlays families (see ../da.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'OK',
  cancel: 'Annuller',
  loading: 'Indlæser',
  error: 'Noget gik galt. Prøv igen.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Forrige',
  next: 'Næste',
  finish: 'Færdig',
  close: 'Luk',
});
