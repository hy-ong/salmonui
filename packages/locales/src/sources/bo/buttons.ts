// Standard Tibetan text of the @salmonui/buttons families.
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'ཕབ་ལེན་བྱེད་བཞིན་པ',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'འདེམས་ཚན་གཞན་དག',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'སྐབས་འཚམས་འདེམས་ཐོ',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'རྒྱབ་ཕྱོགས་སུ་འགྲིལ',
  scrollForward: 'མདུན་ཕྱོགས་སུ་འགྲིལ',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `བསུབ: ${label}`,
});
