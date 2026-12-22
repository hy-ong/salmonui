// Norwegian Nynorsk text of the @salmonui/buttons families. One set of forms
// in every file: infinitives in -e with -j- (leggje, setje), verbs in -a
// (lagra, sletta), participles that agree (valt, vald, valde), feminine nouns
// in -a (rada, fila), and masculine ones in -ar/-ane (kolonnar, kolonnane;
// only "gonger" and "medlemer" take -er).
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'Lastar inn',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'Fleire val',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Kontekstmeny',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rull bakover',
  scrollForward: 'Rull framover',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `Fjern ${label}`,
});

export const backToTop: LocalePack['backToTop'] = /* @__PURE__ */ Object.freeze({
  label: 'Tilbake til toppen',
});
