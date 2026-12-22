// fa text of the @salmonui/overlays families (see ../fa.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'تأیید',
  cancel: 'لغو',
  loading: 'در حال بارگیری',
  error: 'مشکلی پیش آمد. دوباره تلاش کنید.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'قبلی',
  next: 'بعدی',
  finish: 'تمام',
  close: 'بستن',
});
