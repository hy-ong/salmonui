// pl text of the @salmonui/overlays families (see ../pl.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'OK',
  cancel: 'Anuluj',
  loading: 'Ładowanie',
  error: 'Coś poszło nie tak. Spróbuj ponownie.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Wstecz',
  next: 'Dalej',
  finish: 'Gotowe',
  close: 'Zamknij',
});
