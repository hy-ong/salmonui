// Kuvi (Odia script) text of the @salmonui/buttons families.
// Actions are a noun with "kimu" (do); states are a noun with "chālu" (in
// progress), "sesa" (done) or "phel" (failed).
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'ଲୋଡ ଚାଲୁ',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'ଅଧିକ ବିକଲ୍ପା',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ପ୍ରସଙ୍ଗା ମେନୁ',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ପଛା ସ୍କ୍ରୋଲ କିମୁ',
  scrollForward: 'ଆଗା ସ୍କ୍ରୋଲ କିମୁ',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `କାଢ଼ା କିମୁ: ${label}`,
});
