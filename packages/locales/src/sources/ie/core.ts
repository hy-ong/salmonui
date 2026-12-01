// Interlingue (Occidental) text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'supra',
  bottom: 'infra',
  start: 'comense',
  end: 'fine',
  topStart: 'supra al comense',
  topEnd: 'supra al fine',
  bottomStart: 'infra al comense',
  bottomEnd: 'infra al fine',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ti-ci camp es obligatori.',
  validationMin: 'Ples intrar un valore plu grand quam o egal a {0}.',
  validationMax: 'Ples intrar un valore plu micri quam o egal a {0}.',
  validationRange: 'Ples intrar un valore inter {0} e {1}.',
  validationMinLength: { one: 'Ples intrar adminim {0} caractere.', other: 'Ples intrar adminim {0} caracteres.' },
  validationMaxLength: { one: 'Ples intrar ne plu quam {0} caractere.', other: 'Ples intrar ne plu quam {0} caracteres.' },
  validationRangeLength: { one: 'Ples intrar un valore con {0} til {1} caractere.', other: 'Ples intrar un valore con {0} til {1} caracteres.' },
  validationNumber: 'Ples intrar un valid númere.',
  validationDigits: 'Ples intrar solmen cifres.',
  validationEmail: 'Ples intrar un valid adresse de e-posta.',
  validationUrl: 'Ples intrar un valid URL.',
  validationDate: 'Ples intrar un valid date.',
  validationDateIso: 'Ples intrar un valid date (ISO).',
  validationCreditcard: 'Ples intrar un valid númere de carte de credit.',
  validationTel: 'Ples intrar un valid númere de telefon.',
  validationPattern: 'Ples intrar un valore correct.',
  validationValidate: 'Ples intrar un valore correct.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Cluder',
  moved: (position: { readonly x: number; readonly y: number }): string => `Movet a ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Grandore changeat a ${size.width} per ${size.height}`,
  resize: 'Changear li grandore',
  resizeEdge: (edge: string): string => `Changear li grandore (${EDGES[edge] ?? edge})`,
});
