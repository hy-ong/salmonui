// he text of the @salmonui/overlays families (see ../he.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'אישור',
  cancel: 'ביטול',
  loading: 'בטעינה',
  error: 'משהו השתבש. יש לנסות שוב.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'הקודם',
  next: 'הבא',
  finish: 'סיום',
  close: 'סגירה',
});
