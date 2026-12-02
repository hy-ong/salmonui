// Dzongkha (Tibetan script) text of the @salmonui/buttons families.

import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'ལེན་དོ',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'གདམ་ཁ་ ཧེང་བཀལ',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'སྐབས་དོན་ དཀར་ཆག',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'རྒྱབ་ཁ་ལུ་ བཤུད',
  scrollForward: 'མདུན་ཁ་ལུ་ བཤུད',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `${label} བཏོན`,
});
