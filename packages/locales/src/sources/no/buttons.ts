// Norwegian (Bokmål) text of the @salmonui/buttons families.
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'Laster inn',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'Flere valg',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Hurtigmeny',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rull bakover',
  scrollForward: 'Rull fremover',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `Fjern ${label}`,
});

export const backToTop: LocalePack['backToTop'] = /* @__PURE__ */ Object.freeze({
  label: 'Tilbake til toppen',
});
