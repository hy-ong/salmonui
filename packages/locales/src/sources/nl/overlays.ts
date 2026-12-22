// nl text of the @salmonui/overlays families (see ../nl.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'OK',
  cancel: 'Annuleren',
  loading: 'Laden',
  error: 'Er is iets misgegaan. Probeer het opnieuw.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Vorige',
  next: 'Volgende',
  finish: 'Gereed',
  close: 'Sluiten',
});
