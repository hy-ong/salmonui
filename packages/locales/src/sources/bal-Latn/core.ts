// Balochi (Latin script) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'É khánag zaruri ent.',
  validationMin: 'Kimat báyad {0} yá ach {0} mazantar bebit.',
  validationMax: 'Kimat báyad {0} yá ach {0} kasántar bebit.',
  validationRange: 'Kimat báyad {0} o {1}ay nyámá bebit.',
  validationMinLength: 'Kamm ach kamm {0} harf nebeshét.',
  validationMaxLength: 'Ach {0} harfá gésh manebeshét.',
  validationRangeLength: 'Kimatay dráji báyad {0} o {1} harfay nyámá bebit.',
  validationNumber: 'Durostén nambaré nebeshét.',
  validationDigits: 'Bass nambar nebeshét.',
  validationEmail: 'Durostén imél adresé nebeshét.',
  validationUrl: 'Durostén URLé nebeshét.',
  validationDate: 'Durostén tárikhé nebeshét.',
  validationDateIso: 'Durostén tárikhé nebeshét (ISO).',
  validationCreditcard: 'Durostén kredit kárday nambaré nebeshét.',
  validationTel: 'Durostén telipón nambaré nebeshét.',
  validationPattern: 'Durostén kimaté nebeshét.',
  validationValidate: 'Durostén kimaté nebeshét.',
});

// Latin Balochi is written from left to right: start is the left edge, end the right one.
const EDGES: Readonly<Record<string, string>> = {
  top: 'burzay kenár',
  bottom: 'jahlay kenár',
  start: 'chappay kenár',
  end: 'rástay kenár',
  topStart: 'burzay chappén konj',
  topEnd: 'burzay rástén konj',
  bottomStart: 'jahlay chappén konj',
  bottomEnd: 'jahlay rástén konj',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Bandh kanag',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nókén jág: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nókén kadd: ${size.width} × ${size.height}`,
  resize: 'Kaddá badal kanag',
  resizeEdge: (edge: string): string => `Kaddá badal kanag (${EDGES[edge] ?? edge})`,
});
