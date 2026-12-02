// Norwegian Nynorsk text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Dette feltet må fyllast ut.',
  validationMin: 'Skriv inn ein verdi som er større enn eller lik {0}.',
  validationMax: 'Skriv inn ein verdi som er mindre enn eller lik {0}.',
  validationRange: 'Skriv inn ein verdi mellom {0} og {1}.',
  validationMinLength: 'Skriv inn minst {0} teikn.',
  validationMaxLength: 'Skriv inn høgst {0} teikn.',
  validationRangeLength: 'Skriv inn mellom {0} og {1} teikn.',
  validationNumber: 'Skriv inn eit gyldig tal.',
  validationDigits: 'Skriv berre inn siffer.',
  validationEmail: 'Skriv inn ei gyldig e-postadresse.',
  validationUrl: 'Skriv inn ein gyldig URL.',
  validationDate: 'Skriv inn ein gyldig dato.',
  validationDateIso: 'Skriv inn ein gyldig dato (ISO).',
  validationCreditcard: 'Skriv inn eit gyldig kredittkortnummer.',
  validationTel: 'Skriv inn eit gyldig telefonnummer.',
  validationPattern: 'Skriv inn ein rett verdi.',
  validationValidate: 'Skriv inn ein rett verdi.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'øvre kant',
  bottom: 'nedre kant',
  start: 'venstre kant',
  end: 'høgre kant',
  topStart: 'øvre venstre hjørne',
  topEnd: 'øvre høgre hjørne',
  bottomStart: 'nedre venstre hjørne',
  bottomEnd: 'nedre høgre hjørne',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Lukk',
  moved: (position: { readonly x: number; readonly y: number }): string => `Flytta til ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Storleiken er endra til ${size.width} × ${size.height}`,
  resize: 'Endre storleik',
  resizeEdge: (edge: string): string => `Endre storleik (${EDGES[edge] ?? edge})`,
});
