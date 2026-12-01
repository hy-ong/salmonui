// Sanskrit text of the @salmonui/buttons families. Placeholders stand
// apart ("label: value"), so no sandhi or case ending touches them.

import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'आनीयते',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'अधिकविकल्पाः',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'सन्दर्भसूची',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'पृष्ठतः सरणम्',
  scrollForward: 'अग्रतः सरणम्',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `अपसारणम्: ${label}`,
});
