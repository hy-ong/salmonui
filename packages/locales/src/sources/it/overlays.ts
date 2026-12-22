// it text of the @salmonui/overlays families (see ../it.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'OK',
  cancel: 'Annulla',
  loading: 'Caricamento in corso',
  error: 'Si è verificato un errore. Riprova.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Indietro',
  next: 'Avanti',
  finish: 'Fine',
  close: 'Chiudi',
});
