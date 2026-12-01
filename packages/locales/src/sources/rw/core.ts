// Kinyarwanda text of the @salmonui/core families: the shared form field
// validation messages and the dialog core.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Uyu mwanya ugomba kuzuzwa.',
  validationMin: 'Andika agaciro kangana na {0} cyangwa karuta.',
  validationMax: 'Andika agaciro kangana na {0} cyangwa kari munsi yaho.',
  validationRange: 'Andika agaciro kari hagati ya {0} na {1}.',
  validationMinLength: { other: 'Andika nibura inyuguti {0}.' },
  validationMaxLength: { other: 'Andika inyuguti zitarenze {0}.' },
  validationRangeLength: { other: 'Andika agaciro gafite inyuguti ziri hagati ya {0} na {1}.' },
  validationNumber: 'Andika umubare wemewe.',
  validationDigits: 'Andika imibare gusa.',
  validationEmail: "Andika aderesi y'imeyili yemewe.",
  validationUrl: 'Andika URL yemewe.',
  validationDate: 'Andika itariki yemewe.',
  validationDateIso: 'Andika itariki yemewe (ISO).',
  validationCreditcard: "Andika nimero y'ikarita y'inguzanyo yemewe.",
  validationTel: 'Andika nimero ya telefoni yemewe.',
  validationPattern: 'Andika agaciro gakwiye.',
  validationValidate: 'Andika agaciro gakwiye.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'hejuru',
  bottom: 'hasi',
  start: 'ibumoso',
  end: 'iburyo',
  topStart: 'hejuru ibumoso',
  topEnd: 'hejuru iburyo',
  bottomStart: 'hasi ibumoso',
  bottomEnd: 'hasi iburyo',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Funga',
  moved: (position: { readonly x: number; readonly y: number }): string => `Byimuriwe kuri ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ingano nshya: ${size.width} × ${size.height}`,
  resize: 'Hindura ingano',
  resizeEdge: (edge: string): string => `Hindura ingano (${EDGES[edge] ?? edge})`,
});
