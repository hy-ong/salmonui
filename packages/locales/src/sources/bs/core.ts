// Bosnian text of the @salmonui/core families. The length messages follow
// their last number ({0}, or {1} of the range).
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ovo polje je obavezno.',
  validationMin: 'Unesite vrijednost koja je najmanje {0}.',
  validationMax: 'Unesite vrijednost koja je najviše {0}.',
  validationRange: 'Unesite vrijednost između {0} i {1}.',
  validationMinLength: { one: 'Unesite najmanje {0} znak.', few: 'Unesite najmanje {0} znaka.', other: 'Unesite najmanje {0} znakova.' },
  validationMaxLength: { one: 'Unesite najviše {0} znak.', few: 'Unesite najviše {0} znaka.', other: 'Unesite najviše {0} znakova.' },
  validationRangeLength: {
    one: 'Unesite vrijednost dužine od {0} do {1} znaka.',
    few: 'Unesite vrijednost dužine od {0} do {1} znaka.',
    other: 'Unesite vrijednost dužine od {0} do {1} znakova.',
  },
  validationNumber: 'Unesite ispravan broj.',
  validationDigits: 'Unesite samo cifre.',
  validationEmail: 'Unesite ispravnu adresu e-pošte.',
  validationUrl: 'Unesite ispravan URL.',
  validationDate: 'Unesite ispravan datum.',
  validationDateIso: 'Unesite ispravan datum (ISO).',
  validationCreditcard: 'Unesite ispravan broj kreditne kartice.',
  validationTel: 'Unesite ispravan broj telefona.',
  validationPattern: 'Unesite ispravnu vrijednost.',
  validationValidate: 'Unesite ispravnu vrijednost.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'gornja ivica',
  bottom: 'donja ivica',
  start: 'lijeva ivica',
  end: 'desna ivica',
  topStart: 'gornji lijevi ugao',
  topEnd: 'gornji desni ugao',
  bottomStart: 'donji lijevi ugao',
  bottomEnd: 'donji desni ugao',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Zatvori',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nova pozicija: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nova veličina: ${size.width} × ${size.height}`,
  resize: 'Promijeni veličinu',
  resizeEdge: (edge: string): string => `Promijeni veličinu (${EDGES[edge] ?? edge})`,
});
