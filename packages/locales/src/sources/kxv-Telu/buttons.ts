// Kuvi (Telugu script) text of the @salmonui/buttons families.
// Actions are a noun with "kimu" (do); states are a noun with "chālu" (in
// progress), "sesa" (done) or "phel" (failed).
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'లోడ్ చాలు',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'అధిక్ బికల్ప',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ప్రసంగ మెను',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'పఛ స్క్రోల్ కిము',
  scrollForward: 'ఆగ స్క్రోల్ కిము',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `కాఢా కిము: ${label}`,
});
