// Swiss German text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Das Fäld mues uusgfüllt wärde.',
  validationMin: 'Bitte gib en Wärt ii, wo grösser oder gliich {0} isch.',
  validationMax: 'Bitte gib en Wärt ii, wo chliiner oder gliich {0} isch.',
  validationRange: 'Bitte gib en Wärt zwüsche {0} und {1} ii.',
  validationMinLength: { one: 'Bitte gib mindeschtens {0} Zeiche ii.', other: 'Bitte gib mindeschtens {0} Zeiche ii.' },
  validationMaxLength: { one: 'Bitte gib höchschtens {0} Zeiche ii.', other: 'Bitte gib höchschtens {0} Zeiche ii.' },
  validationRangeLength: { one: 'Bitte gib en Wärt mit {0} bis {1} Zeiche ii.', other: 'Bitte gib en Wärt mit {0} bis {1} Zeiche ii.' },
  validationNumber: 'Bitte gib e gültigi Zahl ii.',
  validationDigits: 'Bitte gib nur Ziffere ii.',
  validationEmail: 'Bitte gib e gültigi E-Mail-Adrässe ii.',
  validationUrl: 'Bitte gib e gültigi URL ii.',
  validationDate: 'Bitte gib es gültigs Datum ii.',
  validationDateIso: 'Bitte gib es gültigs Datum ii (ISO).',
  validationCreditcard: 'Bitte gib e gültigi Kreditchartenummere ii.',
  validationTel: 'Bitte gib e gültigi Telefonnummere ii.',
  validationPattern: 'Bitte gib en korrekte Wärt ii.',
  validationValidate: 'Bitte gib en korrekte Wärt ii.',
});

// Edges of a resizable dialog; start and end follow the reading direction.
const EDGES: Readonly<Record<string, string>> = {
  top: 'obe',
  bottom: 'une',
  start: 'Aafang',
  end: 'Änd',
  topStart: 'obe, Aafang',
  topEnd: 'obe, Änd',
  bottomStart: 'une, Aafang',
  bottomEnd: 'une, Änd',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Schliesse',
  moved: (position: { readonly x: number; readonly y: number }): string => `Neui Position: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Neui Gröössi: ${size.width} × ${size.height}`,
  resize: 'Gröössi ändere',
  resizeEdge: (edge: string): string => `Gröössi ändere (${EDGES[edge] ?? edge})`,
});
