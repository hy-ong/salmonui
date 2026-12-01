// Norwegian (Bokmål) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Dette feltet er obligatorisk.',
  validationMin: 'Skriv inn en verdi som er større enn eller lik {0}.',
  validationMax: 'Skriv inn en verdi som er mindre enn eller lik {0}.',
  validationRange: 'Skriv inn en verdi mellom {0} og {1}.',
  validationMinLength: 'Skriv inn minst {0} tegn.',
  validationMaxLength: 'Skriv inn høyst {0} tegn.',
  validationRangeLength: 'Skriv inn en verdi på mellom {0} og {1} tegn.',
  validationNumber: 'Skriv inn et gyldig tall.',
  validationDigits: 'Skriv bare inn sifre.',
  validationEmail: 'Skriv inn en gyldig e-postadresse.',
  validationUrl: 'Skriv inn en gyldig nettadresse.',
  validationDate: 'Skriv inn en gyldig dato.',
  validationDateIso: 'Skriv inn en gyldig dato (ISO).',
  validationCreditcard: 'Skriv inn et gyldig kredittkortnummer.',
  validationTel: 'Skriv inn et gyldig telefonnummer.',
  validationPattern: 'Skriv inn en riktig verdi.',
  validationValidate: 'Skriv inn en riktig verdi.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'øverst',
  bottom: 'nederst',
  start: 'ved starten',
  end: 'ved slutten',
  topStart: 'øverst ved starten',
  topEnd: 'øverst ved slutten',
  bottomStart: 'nederst ved starten',
  bottomEnd: 'nederst ved slutten',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Lukk',
  moved: (position: { readonly x: number; readonly y: number }): string => `Flyttet til ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Størrelsen er endret til ${size.width} ganger ${size.height}`,
  resize: 'Endre størrelse',
  resizeEdge: (edge: string): string => `Endre størrelse (${EDGES[edge] ?? edge})`,
});
