// uk text of the @salmonui/overlays families (see ../uk.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'ОК',
  cancel: 'Скасувати',
  loading: 'Завантаження',
  error: 'Сталася помилка. Спробуйте ще раз.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Назад',
  next: 'Вперед',
  finish: 'Готово',
  close: 'Закрити',
});
