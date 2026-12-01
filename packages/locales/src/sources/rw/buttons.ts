// Kinyarwanda text of the @salmonui/buttons families.

import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'Birimo gupakirwa',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'Andi mahitamo',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: "Urutonde rw'amahitamo",
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Jya inyuma',
  scrollForward: 'Jya imbere',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `Kuraho ${label}`,
});
