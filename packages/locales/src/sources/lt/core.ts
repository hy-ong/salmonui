// Lithuanian text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Šis laukas privalomas.',
  validationMin: 'Įveskite reikšmę, ne mažesnę kaip {0}.',
  validationMax: 'Įveskite reikšmę, ne didesnę kaip {0}.',
  validationRange: 'Įveskite reikšmę nuo {0} iki {1}.',
  validationMinLength: { one: 'Įveskite bent {0} simbolį.', few: 'Įveskite bent {0} simbolius.', other: 'Įveskite bent {0} simbolių.' },
  validationMaxLength: {
    one: 'Įveskite ne daugiau kaip {0} simbolį.',
    few: 'Įveskite ne daugiau kaip {0} simbolius.',
    other: 'Įveskite ne daugiau kaip {0} simbolių.',
  },
  // Genitive after "iki".
  validationRangeLength: { one: 'Įveskite nuo {0} iki {1} simbolio.', few: 'Įveskite nuo {0} iki {1} simbolių.', other: 'Įveskite nuo {0} iki {1} simbolių.' },
  validationNumber: 'Įveskite tinkamą skaičių.',
  validationDigits: 'Įveskite tik skaitmenis.',
  validationEmail: 'Įveskite tinkamą el. pašto adresą.',
  validationUrl: 'Įveskite tinkamą URL.',
  validationDate: 'Įveskite tinkamą datą.',
  validationDateIso: 'Įveskite tinkamą datą (ISO).',
  validationCreditcard: 'Įveskite tinkamą kredito kortelės numerį.',
  validationTel: 'Įveskite tinkamą telefono numerį.',
  validationPattern: 'Įveskite tinkamą reikšmę.',
  validationValidate: 'Įveskite tinkamą reikšmę.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'viršus',
  bottom: 'apačia',
  start: 'pradžia',
  end: 'pabaiga',
  topStart: 'viršus ir pradžia',
  topEnd: 'viršus ir pabaiga',
  bottomStart: 'apačia ir pradžia',
  bottomEnd: 'apačia ir pabaiga',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Uždaryti',
  moved: (position: { readonly x: number; readonly y: number }): string => `Perkelta į ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Dydis pakeistas į ${size.width} × ${size.height}`,
  resize: 'Keisti dydį',
  resizeEdge: (edge: string): string => `Keisti dydį (${EDGES[edge] ?? edge})`,
});
