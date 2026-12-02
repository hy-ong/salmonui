// Serbian (Latin, Ekavian) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ovo polje je obavezno.',
  validationMin: 'Unesite vrednost koja nije manja od {0}.',
  validationMax: 'Unesite vrednost koja nije veća od {0}.',
  validationRange: 'Unesite vrednost između {0} i {1}.',
  validationMinLength: {
    one: 'Unesite najmanje {0} znak.',
    few: 'Unesite najmanje {0} znaka.',
    other: 'Unesite najmanje {0} znakova.',
  },
  validationMaxLength: {
    one: 'Unesite najviše {0} znak.',
    few: 'Unesite najviše {0} znaka.',
    other: 'Unesite najviše {0} znakova.',
  },
  // The form follows {1}, which needs the genitive here.
  validationRangeLength: {
    one: 'Unesite vrednost dužine od {0} do {1} znaka.',
    few: 'Unesite vrednost dužine od {0} do {1} znaka.',
    other: 'Unesite vrednost dužine od {0} do {1} znakova.',
  },
  validationNumber: 'Unesite ispravan broj.',
  validationDigits: 'Unesite samo cifre.',
  validationEmail: 'Unesite ispravnu adresu e-pošte.',
  validationUrl: 'Unesite ispravnu URL adresu.',
  validationDate: 'Unesite ispravan datum.',
  validationDateIso: 'Unesite ispravan datum (ISO).',
  validationCreditcard: 'Unesite ispravan broj platne kartice.',
  validationTel: 'Unesite ispravan broj telefona.',
  validationPattern: 'Unesite ispravnu vrednost.',
  validationValidate: 'Unesite ispravnu vrednost.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'gornja ivica',
  bottom: 'donja ivica',
  start: 'leva ivica',
  end: 'desna ivica',
  topStart: 'gornji levi ugao',
  topEnd: 'gornji desni ugao',
  bottomStart: 'donji levi ugao',
  bottomEnd: 'donji desni ugao',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Zatvori',
  moved: (position: { readonly x: number; readonly y: number }): string => `Premešteno na ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nova veličina: ${size.width} × ${size.height}`,
  resize: 'Promeni veličinu',
  resizeEdge: (edge: string): string => `Promeni veličinu (${EDGES[edge] ?? edge})`,
});
