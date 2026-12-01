// Croatian text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ovo je polje obavezno.',
  validationMin: 'Unesite vrijednost veću od ili jednaku {0}.',
  validationMax: 'Unesite vrijednost manju od ili jednaku {0}.',
  validationRange: 'Unesite vrijednost između {0} i {1}.',
  validationMinLength: { one: 'Unesite najmanje {0} znak.', few: 'Unesite najmanje {0} znaka.', other: 'Unesite najmanje {0} znakova.' },
  validationMaxLength: { one: 'Unesite najviše {0} znak.', few: 'Unesite najviše {0} znaka.', other: 'Unesite najviše {0} znakova.' },
  validationRangeLength: { one: 'Unesite od {0} do {1} znaka.', few: 'Unesite od {0} do {1} znaka.', other: 'Unesite od {0} do {1} znakova.' },
  validationNumber: 'Unesite valjan broj.',
  validationDigits: 'Unesite samo znamenke.',
  validationEmail: 'Unesite valjanu adresu e-pošte.',
  validationUrl: 'Unesite valjan URL.',
  validationDate: 'Unesite valjan datum.',
  validationDateIso: 'Unesite valjan datum (ISO).',
  validationCreditcard: 'Unesite valjan broj kreditne kartice.',
  validationTel: 'Unesite valjan telefonski broj.',
  validationPattern: 'Unesite ispravnu vrijednost.',
  validationValidate: 'Unesite ispravnu vrijednost.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'gornji rub',
  bottom: 'donji rub',
  start: 'lijevi rub',
  end: 'desni rub',
  topStart: 'gornji lijevi kut',
  topEnd: 'gornji desni kut',
  bottomStart: 'donji lijevi kut',
  bottomEnd: 'donji desni kut',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Zatvori',
  moved: (position: { readonly x: number; readonly y: number }): string => `Novi položaj: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nova veličina: ${size.width} × ${size.height}`,
  resize: 'Promijeni veličinu',
  resizeEdge: (edge: string): string => `Promijeni veličinu (${EDGES[edge] ?? edge})`,
});
