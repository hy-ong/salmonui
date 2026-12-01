// K'iche' text of the @salmonui/buttons families (ALMG spelling, Guatemala).
// The glottal stop is the ASCII apostrophe, so the texts use double quotes.

import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: "Kak'am loq",
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: "Ch'aqa' chik taq cha'oj",
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: "Cholb'al taq chak",
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: "Chasilob'a' chi rij",
  scrollForward: "Chasilob'a' chuwach",
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `Chesaj: ${label}`,
});
