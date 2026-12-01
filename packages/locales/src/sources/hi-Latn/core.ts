// Hindi (Latin script) text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'upar',
  bottom: 'neeche',
  start: 'shuruaat',
  end: 'aakhir',
  topStart: 'upar, shuruaat ki taraf',
  topEnd: 'upar, aakhir ki taraf',
  bottomStart: 'neeche, shuruaat ki taraf',
  bottomEnd: 'neeche, aakhir ki taraf',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Yeh field zaroori hai.',
  validationMin: '{0} ya usse badi value daalein.',
  validationMax: '{0} ya usse chhoti value daalein.',
  validationRange: '{0} aur {1} ke beech ki value daalein.',
  validationMinLength: { one: 'Kam se kam {0} character daalein.', other: 'Kam se kam {0} characters daalein.' },
  validationMaxLength: { one: 'Zyada se zyada {0} character daalein.', other: 'Zyada se zyada {0} characters daalein.' },
  validationRangeLength: { one: 'Aisi value daalein jiski lambai {0} se {1} character ho.', other: 'Aisi value daalein jiski lambai {0} se {1} characters ho.' },
  validationNumber: 'Sahi number daalein.',
  validationDigits: 'Sirf digits daalein.',
  validationEmail: 'Sahi email address daalein.',
  validationUrl: 'Sahi URL daalein.',
  validationDate: 'Sahi tareekh daalein.',
  validationDateIso: 'Sahi tareekh (ISO) daalein.',
  validationCreditcard: 'Sahi credit card number daalein.',
  validationTel: 'Sahi phone number daalein.',
  validationPattern: 'Sahi value daalein.',
  validationValidate: 'Sahi value daalein.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Band karein',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nayi jagah: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Naya size: ${size.width} × ${size.height}`,
  resize: 'Size badlein',
  resizeEdge: (edge: string): string => `Size badlein (${EDGES[edge] ?? edge})`,
});
