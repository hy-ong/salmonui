// Finnish text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// The Data Grid and the Query Builder repeat the same messages.
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Tämä kenttä on pakollinen.',
  validationMin: 'Arvon on oltava vähintään {0}.',
  validationMax: 'Arvon on oltava enintään {0}.',
  validationRange: 'Arvon on oltava välillä {0} – {1}.',
  validationMinLength: { one: 'Kirjoita vähintään yksi merkki.', other: 'Kirjoita vähintään {0} merkkiä.' },
  validationMaxLength: { one: 'Kirjoita enintään yksi merkki.', other: 'Kirjoita enintään {0} merkkiä.' },
  validationRangeLength: 'Merkkimäärän on oltava välillä {0} – {1}.',
  validationNumber: 'Kirjoita kelvollinen luku.',
  validationDigits: 'Kirjoita vain numeroita.',
  validationEmail: 'Kirjoita kelvollinen sähköpostiosoite.',
  validationUrl: 'Kirjoita kelvollinen URL-osoite.',
  validationDate: 'Kirjoita kelvollinen päivämäärä.',
  validationDateIso: 'Kirjoita kelvollinen päivämäärä (ISO).',
  validationCreditcard: 'Kirjoita kelvollinen luottokortin numero.',
  validationTel: 'Kirjoita kelvollinen puhelinnumero.',
  validationPattern: 'Kirjoita oikea arvo.',
  validationValidate: 'Kirjoita oikea arvo.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'yläreuna',
  bottom: 'alareuna',
  start: 'alkureuna',
  end: 'loppureuna',
  topStart: 'yläreuna, alku',
  topEnd: 'yläreuna, loppu',
  bottomStart: 'alareuna, alku',
  bottomEnd: 'alareuna, loppu',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Sulje',
  moved: (position: { readonly x: number; readonly y: number }): string => `Uusi sijainti: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Uusi koko: ${size.width} × ${size.height}`,
  resize: 'Muuta kokoa',
  resizeEdge: (edge: string): string => `Muuta kokoa (${EDGES[edge] ?? edge})`,
});
