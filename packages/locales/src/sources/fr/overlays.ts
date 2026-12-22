// fr text of the @salmonui/overlays families (see ../fr.ts). Dialog
// and Drawer read the `dialog` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

export const alertDialog: LocalePack['alertDialog'] = /* @__PURE__ */ Object.freeze({
  ok: 'OK',
  cancel: 'Annuler',
  loading: 'Chargement en cours',
  error: 'Une erreur s’est produite. Réessayez.',
});

export const tour: LocalePack['tour'] = /* @__PURE__ */ Object.freeze({
  previous: 'Précédent',
  next: 'Suivant',
  finish: 'Terminé',
  close: 'Fermer',
});
