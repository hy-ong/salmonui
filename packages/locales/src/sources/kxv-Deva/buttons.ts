// Kuvi (Devanagari script) text of the @salmonui/buttons families.
// Actions are a noun with "kimu" (do); states are a noun with "chālu" (in
// progress), "sesa" (done) or "phel" (failed).
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'लोड चालु',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'अधिक बिकल्पा',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'प्रसंगा मेनु',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'पछा स्क्रोल किमु',
  scrollForward: 'आगा स्क्रोल किमु',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `काढ़ा किमु: ${label}`,
});
