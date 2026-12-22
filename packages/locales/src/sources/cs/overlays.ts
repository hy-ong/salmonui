// cs text of the @salmonui/overlays families (see ../cs.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'OK',
  cancel: 'Zrušit',
  loading: 'Načítání',
  error: 'Něco se nepovedlo. Zkuste to znovu.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Předchozí',
  next: 'Další',
  finish: 'Hotovo',
  close: 'Zavřít',
});
