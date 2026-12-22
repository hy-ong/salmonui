// de text of the @salmonui/overlays families (see ../de.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'OK',
  cancel: 'Abbrechen',
  loading: 'Wird geladen',
  error: 'Ein Fehler ist aufgetreten. Versuchen Sie es erneut.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Zurück',
  next: 'Weiter',
  finish: 'Fertig',
  close: 'Schließen',
});
