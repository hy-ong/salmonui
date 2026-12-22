// ar text of the @salmonui/overlays families (see ../ar.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'موافق',
  cancel: 'إلغاء',
  loading: 'جارٍ التحميل',
  error: 'حدث خطأ. يُرجى إعادة المحاولة.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'السابق',
  next: 'التالي',
  finish: 'تم',
  close: 'إغلاق',
});
