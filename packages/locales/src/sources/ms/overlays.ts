// ms text of the @salmonui/overlays families (see ../ms.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'OK',
  cancel: 'Batal',
  loading: 'Memuatkan',
  error: 'Ralat berlaku. Sila cuba semula.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Sebelumnya',
  next: 'Seterusnya',
  finish: 'Selesai',
  close: 'Tutup',
});
