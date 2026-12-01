// Kuvi (Latin script) text of the @salmonui/buttons families.
// Actions are a noun with "kimu" (do); states are a noun with "chālu" (in
// progress), "sesa" (done) or "phel" (failed). Long vowels carry a macron.
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'Lōḍ chālu',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'Adhik bikalpa',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Prasanga menu',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Pachha skrōl kimu',
  scrollForward: 'Āga skrōl kimu',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `Kāḍhā kimu: ${label}`,
});
