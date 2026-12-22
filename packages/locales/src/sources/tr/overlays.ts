// tr text of the @salmonui/overlays families (see ../tr.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'Tamam',
  cancel: 'İptal',
  loading: 'Yükleniyor',
  error: 'Bir sorun oluştu. Yeniden deneyin.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Önceki',
  next: 'Sonraki',
  finish: 'Bitti',
  close: 'Kapat',
});
