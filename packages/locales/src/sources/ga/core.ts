// Irish text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Tá an réimse seo riachtanach.',
  validationMin: 'Cuir isteach luach atá cothrom le {0} nó níos mó.',
  validationMax: 'Cuir isteach luach atá cothrom le {0} nó níos lú.',
  validationRange: 'Cuir isteach luach idir {0} agus {1}.',
  validationMinLength: { one: 'Cuir isteach {0} charachtar ar a laghad.', two: 'Cuir isteach {0} charachtar ar a laghad.', few: 'Cuir isteach {0} charachtar ar a laghad.', many: 'Cuir isteach {0} gcarachtar ar a laghad.', other: 'Cuir isteach {0} carachtar ar a laghad.' },
  validationMaxLength: { one: 'Cuir isteach {0} charachtar ar a mhéad.', two: 'Cuir isteach {0} charachtar ar a mhéad.', few: 'Cuir isteach {0} charachtar ar a mhéad.', many: 'Cuir isteach {0} gcarachtar ar a mhéad.', other: 'Cuir isteach {0} carachtar ar a mhéad.' },
  validationRangeLength: { one: 'Cuir isteach luach ina bhfuil idir {0} agus {1} charachtar.', two: 'Cuir isteach luach ina bhfuil idir {0} agus {1} charachtar.', few: 'Cuir isteach luach ina bhfuil idir {0} agus {1} charachtar.', many: 'Cuir isteach luach ina bhfuil idir {0} agus {1} gcarachtar.', other: 'Cuir isteach luach ina bhfuil idir {0} agus {1} carachtar.' },
  validationNumber: 'Cuir isteach uimhir bhailí.',
  validationDigits: 'Ná cuir isteach ach digití.',
  validationEmail: 'Cuir isteach seoladh ríomhphoist bailí.',
  validationUrl: 'Cuir isteach URL bailí.',
  validationDate: 'Cuir isteach dáta bailí.',
  validationDateIso: 'Cuir isteach dáta bailí (ISO).',
  validationCreditcard: 'Cuir isteach uimhir bhailí chárta creidmheasa.',
  validationTel: 'Cuir isteach uimhir bhailí teileafóin.',
  validationPattern: 'Cuir isteach luach ceart.',
  validationValidate: 'Cuir isteach luach ceart.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Dún',
  moved: (position: { readonly x: number; readonly y: number }): string => `Bogtha go ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Méid athraithe go ${size.width} × ${size.height}`,
  resize: 'Athraigh an méid',
  resizeEdge: (edge: string): string => `Athraigh an méid (${EDGES[edge] ?? edge})`,
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'barr',
  bottom: 'bun',
  start: 'taobh clé',
  end: 'taobh deas',
  topStart: 'barr ar clé',
  topEnd: 'barr ar dheis',
  bottomStart: 'bun ar clé',
  bottomEnd: 'bun ar dheis',
};
