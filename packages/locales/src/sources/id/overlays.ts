// id text of the @salmonui/overlays families (see ../id.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'OK',
  cancel: 'Batal',
  loading: 'Memuat',
  error: 'Terjadi kesalahan. Silakan coba lagi.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Sebelumnya',
  next: 'Berikutnya',
  finish: 'Selesai',
  close: 'Tutup',
});
