// Coptic (Bohairic) text of the @salmonui/buttons families. Written in
// lowercase Coptic letters without jinkim; nouns do not change with a
// number, so plural texts need only `other`.

import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'ⲡⲓⲓⲛⲓ ⲉϧⲟⲩⲛ',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'ϩⲁⲛⲕⲉϩⲱⲃ',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ⲕⲁⲧⲁⲗⲟⲅⲟⲥ ⲛⲧⲉ ⲡⲁⲓⲙⲁ',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ⲕⲓⲙ ⲉⲫⲁϩⲟⲩ',
  scrollForward: 'ⲕⲓⲙ ⲉⲡⲉⲙⲑⲟ',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `ⲱⲗⲓ: ${label}`,
});
