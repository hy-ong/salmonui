// es text of the @salmonui/overlays families (see ../es.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'Aceptar',
  cancel: 'Cancelar',
  loading: 'Cargando',
  error: 'Se produjo un error. Inténtelo de nuevo.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Anterior',
  next: 'Siguiente',
  finish: 'Listo',
  close: 'Cerrar',
});
