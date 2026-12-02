// Nheengatu text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// Names of the dialog edges in the resize handle label.
const EDGES: Readonly<Record<string, string>> = {
  top: 'iwaté',
  bottom: 'wirpe',
  start: 'yupirũsawa',
  end: 'paúsawa',
  topStart: 'iwaté, yupirũsawa',
  topEnd: 'iwaté, paúsawa',
  bottomStart: 'wirpe, yupirũsawa',
  bottomEnd: 'wirpe, paúsawa',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Rembúri maã kuá kampu upé.',
  validationMin: 'Rembúri yepé waru {0}, u turusú {0} suí.',
  validationMax: 'Rembúri yepé waru {0}, u mirĩ {0} suí.',
  validationRange: 'Rembúri yepé waru {0} asuí {1} mbitepe.',
  validationMinLength: { other: 'Rembúri letra itá, mirĩ rete {0}.' },
  validationMaxLength: { other: 'Rembúri letra itá, turusú rete {0}.' },
  validationRangeLength: { other: 'Rembúri yepé waru, letra itá {0} asuí {1} mbitepe.' },
  validationNumber: 'Rembúri yepé papasawa katu.',
  validationDigits: 'Rembúri papasawa-sangawa itá ãnhu.',
  validationEmail: 'Rembúri yepé email katu.',
  validationUrl: 'Rembúri yepé URL katu.',
  validationDate: 'Rembúri yepé ara katu.',
  validationDateIso: 'Rembúri yepé ara katu (ISO).',
  validationCreditcard: 'Rembúri yepé kartãu-kreditu papasawa katu.',
  validationTel: 'Rembúri yepé telefoni papasawa katu.',
  validationPattern: 'Rembúri yepé waru katu.',
  validationValidate: 'Rembúri yepé waru katu.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Resukenda',
  moved: (position: { readonly x: number; readonly y: number }): string => `Usasá ${position.x}, ${position.y} kití`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Turususawa pisasú: ${size.width} × ${size.height}`,
  resize: 'Remudari turususawa',
  resizeEdge: (edge: string): string => `Remudari turususawa (${EDGES[edge] ?? edge})`,
});
