// Afrikaans text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'bo',
  bottom: 'onder',
  start: 'begin',
  end: 'einde',
  topStart: 'bo aan die begin',
  topEnd: 'bo aan die einde',
  bottomStart: 'onder aan die begin',
  bottomEnd: 'onder aan die einde',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Hierdie veld word vereis.',
  validationMin: 'Voer ’n waarde groter as of gelyk aan {0} in.',
  validationMax: 'Voer ’n waarde kleiner as of gelyk aan {0} in.',
  validationRange: 'Voer ’n waarde tussen {0} en {1} in.',
  validationMinLength: { one: 'Voer minstens {0} karakter in.', other: 'Voer minstens {0} karakters in.' },
  validationMaxLength: { one: 'Voer hoogstens {0} karakter in.', other: 'Voer hoogstens {0} karakters in.' },
  validationRangeLength: { one: 'Voer ’n waarde van {0} tot {1} karakter in.', other: 'Voer ’n waarde van {0} tot {1} karakters in.' },
  validationNumber: 'Voer ’n geldige getal in.',
  validationDigits: 'Voer net syfers in.',
  validationEmail: 'Voer ’n geldige e-posadres in.',
  validationUrl: 'Voer ’n geldige URL in.',
  validationDate: 'Voer ’n geldige datum in.',
  validationDateIso: 'Voer ’n geldige datum (ISO) in.',
  validationCreditcard: 'Voer ’n geldige kredietkaartnommer in.',
  validationTel: 'Voer ’n geldige telefoonnommer in.',
  validationPattern: 'Voer ’n korrekte waarde in.',
  validationValidate: 'Voer ’n korrekte waarde in.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Maak toe',
  moved: (position: { readonly x: number; readonly y: number }): string => `Geskuif na ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Grootte verander na ${size.width} by ${size.height}`,
  resize: 'Verander grootte',
  resizeEdge: (edge: string): string => `Verander grootte (${EDGES[edge] ?? edge})`,
});
