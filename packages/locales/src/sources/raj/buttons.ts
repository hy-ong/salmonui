// Rajasthani text of the @salmonui/buttons families (Devanagari, Marwari-based
// standard: copula है, genitive रो/री/रा, negation कोनी).

import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'लोड हो रह्यो है',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'और विकल्प',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'संदर्भ मेनू',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'लारै सरकावो',
  scrollForward: 'आगै सरकावो',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `हटावो: ${label}`,
});
