// Slovenian text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'To polje je obvezno.',
  validationMin: 'Vnesite vrednost, ki je enaka {0} ali višja.',
  validationMax: 'Vnesite vrednost, ki je enaka {0} ali nižja.',
  validationRange: 'Vnesite vrednost od {0} do {1}.',
  validationMinLength: {
    one: 'Vnesite najmanj {0} znak.',
    two: 'Vnesite najmanj {0} znaka.',
    few: 'Vnesite najmanj {0} znake.',
    other: 'Vnesite najmanj {0} znakov.',
  },
  validationMaxLength: {
    one: 'Vnesite največ {0} znak.',
    two: 'Vnesite največ {0} znaka.',
    few: 'Vnesite največ {0} znake.',
    other: 'Vnesite največ {0} znakov.',
  },
  validationRangeLength: 'Število znakov mora biti od {0} do {1}.',
  validationNumber: 'Vnesite veljavno število.',
  validationDigits: 'Vnesite samo števke.',
  validationEmail: 'Vnesite veljaven e-poštni naslov.',
  validationUrl: 'Vnesite veljaven naslov URL.',
  validationDate: 'Vnesite veljaven datum.',
  validationDateIso: 'Vnesite veljaven datum (ISO).',
  validationCreditcard: 'Vnesite veljavno številko kreditne kartice.',
  validationTel: 'Vnesite veljavno telefonsko številko.',
  validationPattern: 'Vnesite pravilno vrednost.',
  validationValidate: 'Vnesite pravilno vrednost.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'zgornji rob',
  bottom: 'spodnji rob',
  start: 'začetni rob',
  end: 'končni rob',
  topStart: 'zgornji začetni kot',
  topEnd: 'zgornji končni kot',
  bottomStart: 'spodnji začetni kot',
  bottomEnd: 'spodnji končni kot',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Zapri',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nov položaj: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nova velikost: ${size.width} × ${size.height}`,
  resize: 'Spremeni velikost',
  resizeEdge: (edge: string): string => `Spremeni velikost (${EDGES[edge] ?? edge})`,
});
