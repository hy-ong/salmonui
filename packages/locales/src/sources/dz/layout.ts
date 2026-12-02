// Dzongkha (Tibetan script) text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ཚད་བསྒྱུར',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'སྒྲོམ་ཁྲམ',
  instructions: 'སྒྲོམ་ཁྲམ་ འཐུ་ནི་ལུ་ Enter ཡང་ན་ Space ཨེབ། མདའ་རྟགས་ལྡེ་མིག་གིས་ སྤོཝ་ཨིན། Shift དང་ མདའ་རྟགས་ལྡེ་མིག་གིས་ ཚད་བསྒྱུརཝ་ཨིན། Enter ཡང་ན་ Space གིས་ བཞགཔ་ཨིན། Escape གིས་ ཆ་མེད་གཏངམ་ཨིན།',
  grabbed: '{label} འཐུ་ཡི: གྲལ་ཐིག་ {row}, ཀ་ཐིག་ {column}།',
  moved: '{label} སྤོ་ཡི: གྲལ་ཐིག་ {row}, ཀ་ཐིག་ {column}།',
  resized: '{label} ཚད་བསྒྱུར་ཡི: {width} × {height}།',
  dropped: '{label} བཞག་ཡི: གྲལ་ཐིག་ {row}, ཀ་ཐིག་ {column}།',
  cancelled: '{label} ལོག་ཡི: གྲལ་ཐིག་ {row}, ཀ་ཐིག་ {column}།',
});
