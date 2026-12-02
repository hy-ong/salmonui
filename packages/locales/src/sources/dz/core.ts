// Dzongkha (Tibetan script) text of the @salmonui/core families. Dzongkha
// has only the plural category other; counted nouns do not change.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ས་སྒོ་ འདི་ བཀང་དགོ།',
  validationMin: '{0} དང་ མཉམ་ ཡང་ན་ དེ་ལས་ ལྷགཔ་ཅིག་ བཙུགས་གནང་།',
  validationMax: '{0} དང་ མཉམ་ ཡང་ན་ དེ་ལས་ ཉུངམ་ཅིག་ བཙུགས་གནང་།',
  validationRange: '{0} དང་ {1} གི་བར་ན་ གནས་གོང་ཅིག་ བཙུགས་གནང་།',
  validationMinLength: { other: 'ཉུང་ཤོས་ ཡིག་འབྲུ་ {0} བཙུགས་གནང་།' },
  validationMaxLength: { other: 'མང་ཤོས་ ཡིག་འབྲུ་ {0} ལས་ མ་ལྷགཔ་ བཙུགས་གནང་།' },
  validationRangeLength: { other: 'ཡིག་འབྲུ་ {0} ལས་ {1} ཚུན་ཚོད་ཀྱི་ གནས་གོང་ཅིག་ བཙུགས་གནང་།' },
  validationNumber: 'ཨང་གྲངས་ ནོར་བ་མེདཔ་ཅིག་ བཙུགས་གནང་།',
  validationDigits: 'ཨང་ཡིག་ རྐྱངམ་ཅིག་ བཙུགས་གནང་།',
  validationEmail: 'གློག་འཕྲིན་ ཁ་བྱང་ ནོར་བ་མེདཔ་ཅིག་ བཙུགས་གནང་།',
  validationUrl: 'URL ནོར་བ་མེདཔ་ཅིག་ བཙུགས་གནང་།',
  validationDate: 'ཚེས་གྲངས་ ནོར་བ་མེདཔ་ཅིག་ བཙུགས་གནང་།',
  validationDateIso: 'ཚེས་གྲངས་ ནོར་བ་མེདཔ་ཅིག་ (ISO) བཙུགས་གནང་།',
  validationCreditcard: 'བུན་ཤོག་ ཨང་གྲངས་ ནོར་བ་མེདཔ་ཅིག་ བཙུགས་གནང་།',
  validationTel: 'བརྒྱུད་འཕྲིན་ ཨང་གྲངས་ ནོར་བ་མེདཔ་ཅིག་ བཙུགས་གནང་།',
  validationPattern: 'གནས་གོང་ ངེས་བདེན་ཅིག་ བཙུགས་གནང་།',
  validationValidate: 'གནས་གོང་ ངེས་བདེན་ཅིག་ བཙུགས་གནང་།',
});

// The edges `resizeEdge` names, keyed as the component passes them.
const EDGES: Readonly<Record<string, string>> = {
  top: 'མགུ་ཏོག',
  bottom: 'མཐིལ',
  start: 'འགོ་ཐོག་གི་ཟུར',
  end: 'མཇུག་གི་ཟུར',
  topStart: 'མགུ་ཏོག་ འགོ་ཐོག་གི་ཟུར',
  topEnd: 'མགུ་ཏོག་ མཇུག་གི་ཟུར',
  bottomStart: 'མཐིལ་ འགོ་ཐོག་གི་ཟུར',
  bottomEnd: 'མཐིལ་ མཇུག་གི་ཟུར',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ཁ་བསྡམས',
  moved: (position: { readonly x: number; readonly y: number }): string => `སྤོ་ཡི: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ཚད་བསྒྱུར་ཡི: ${size.width} × ${size.height}`,
  resize: 'ཚད་བསྒྱུར',
  resizeEdge: (edge: string): string => `ཚད་བསྒྱུར (${EDGES[edge] ?? edge})`,
});
