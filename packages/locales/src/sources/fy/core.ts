// West Frisian text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'boppe',
  bottom: 'ûnder',
  start: 'begjin',
  end: 'ein',
  topStart: 'boppe oan it begjin',
  topEnd: 'boppe oan it ein',
  bottomStart: 'ûnder oan it begjin',
  bottomEnd: 'ûnder oan it ein',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Dit fjild is ferplicht.',
  validationMin: 'Fier in wearde yn dy’t grutter as of gelyk oan {0} is.',
  validationMax: 'Fier in wearde yn dy’t lytser as of gelyk oan {0} is.',
  validationRange: 'Fier in wearde tusken {0} en {1} yn.',
  validationMinLength: { one: 'Fier minstens {0} teken yn.', other: 'Fier minstens {0} tekens yn.' },
  validationMaxLength: { one: 'Fier net mear as {0} teken yn.', other: 'Fier net mear as {0} tekens yn.' },
  validationRangeLength: { one: 'Fier in wearde fan {0} oant {1} teken yn.', other: 'Fier in wearde fan {0} oant {1} tekens yn.' },
  validationNumber: 'Fier in jildich getal yn.',
  validationDigits: 'Fier allinnich sifers yn.',
  validationEmail: 'Fier in jildich e-mailadres yn.',
  validationUrl: 'Fier in jildige URL yn.',
  validationDate: 'Fier in jildige datum yn.',
  validationDateIso: 'Fier in jildige datum (ISO) yn.',
  validationCreditcard: 'Fier in jildich kredytkaartnûmer yn.',
  validationTel: 'Fier in jildich telefoannûmer yn.',
  validationPattern: 'Fier in korrekte wearde yn.',
  validationValidate: 'Fier in korrekte wearde yn.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Slute',
  moved: (position: { readonly x: number; readonly y: number }): string => `Ferpleatst nei ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Grutte feroare nei ${size.width} by ${size.height}`,
  resize: 'Grutte feroarje',
  resizeEdge: (edge: string): string => `Grutte feroarje (${EDGES[edge] ?? edge})`,
});
