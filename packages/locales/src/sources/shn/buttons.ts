// Shan text of the @salmonui/buttons families. Shan has no plural forms.

import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'တိုၵ်ႉဢဝ်မႃး',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'တၢင်းလိူၵ်ႈ ထႅင်ႈ',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'မႄႈၼူး ၸွမ်းတီႈ',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ၶိူၼ်ႈၶိုၼ်းလင်',
  scrollForward: 'ၶိူၼ်ႈၵႂႃႇၼႃႈ',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `ထွၼ်ပႅတ်ႈ ${label}`,
});
