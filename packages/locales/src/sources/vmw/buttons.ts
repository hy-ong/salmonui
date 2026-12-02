// Makhuwa text of the @salmonui/buttons families. Actions are infinitives
// ("Okumiha"); technical nouns are Portuguese loans with a class 9/10
// prefix ("ekoluna", "ikoluna").
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'Okarekari',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'Ithanlo ikina',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Emenu ya mwaha',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Othaamiha ottuli',
  scrollForward: 'Othaamiha ohoolo',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `Okumiha ${label}`,
});
