// Tigrinya text of the @salmonui/buttons families. Actions are verbal nouns,
// which do not address the user by gender.

import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'ይጽዓን ኣሎ',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'ተወሳኺ ኣማራጺታት',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ናይ ኩነታት ሜኑ',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ንድሕሪት ምስሓብ',
  scrollForward: 'ንቕድሚት ምስሓብ',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `ምእላይ፦ ${label}`,
});
