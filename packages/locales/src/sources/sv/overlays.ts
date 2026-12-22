// sv text of the @salmonui/overlays families (see ../sv.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'OK',
  cancel: 'Avbryt',
  loading: 'Läser in',
  error: 'Något gick fel. Försök igen.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Föregående',
  next: 'Nästa',
  finish: 'Klar',
  close: 'Stäng',
});
