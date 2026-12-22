// pt text of the @salmonui/overlays families (see ../pt.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'OK',
  cancel: 'Cancelar',
  loading: 'Carregando',
  error: 'Algo deu errado. Tente novamente.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Anterior',
  next: 'Próximo',
  finish: 'Concluir',
  close: 'Fechar',
});
