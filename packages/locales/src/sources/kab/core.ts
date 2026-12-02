// Kabyle text of the @salmonui/core families: the shared form field
// validation messages and the dialog core.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ilaq ad teččareḍ urti-a.',
  validationMin: 'Sekcem azal ma drus {0}.',
  validationMax: 'Sekcem azal ma ugar {0}.',
  validationRange: 'Sekcem azal gar {0} d {1}.',
  validationMinLength: { one: 'Sekcem ma drus {0} n usekkil.', other: 'Sekcem ma drus {0} n yisekkilen.' },
  validationMaxLength: { one: 'Sekcem ma ugar {0} n usekkil.', other: 'Sekcem ma ugar {0} n yisekkilen.' },
  validationRangeLength: { one: 'Sekcem azal gar {0} d {1} n usekkil.', other: 'Sekcem azal gar {0} d {1} n yisekkilen.' },
  validationNumber: 'Sekcem amḍan ameɣtu.',
  validationDigits: 'Sekcem imḍanen kan.',
  validationEmail: 'Sekcem tansa imayl tameɣtut.',
  validationUrl: 'Sekcem URL ameɣtu.',
  validationDate: 'Sekcem azemz ameɣtu.',
  validationDateIso: 'Sekcem azemz ameɣtu (ISO).',
  validationCreditcard: 'Sekcem uṭṭun ameɣtu n tkarḍa n usmad.',
  validationTel: 'Sekcem uṭṭun ameɣtu n tiliɣri.',
  validationPattern: 'Sekcem azal iṣeḥḥan.',
  validationValidate: 'Sekcem azal iṣeḥḥan.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'afella',
  bottom: 'adda',
  start: 'azelmaḍ',
  end: 'ayeffus',
  topStart: 'afella azelmaḍ',
  topEnd: 'afella ayeffus',
  bottomStart: 'adda azelmaḍ',
  bottomEnd: 'adda ayeffus',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Mdel',
  moved: (position: { readonly x: number; readonly y: number }): string => `Adeg amaynut: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Tiddi tamaynut: ${size.width} × ${size.height}`,
  resize: 'Beddel tiddi',
  resizeEdge: (edge: string): string => `Beddel tiddi (${EDGES[edge] ?? edge})`,
});
