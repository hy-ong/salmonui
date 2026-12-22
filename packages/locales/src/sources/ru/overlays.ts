// ru text of the @salmonui/overlays families (see ../ru.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'ОК',
  cancel: 'Отмена',
  loading: 'Загрузка',
  error: 'Что-то пошло не так. Повторите попытку.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Назад',
  next: 'Вперёд',
  finish: 'Готово',
  close: 'Закрыть',
});
