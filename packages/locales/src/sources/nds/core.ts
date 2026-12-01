// Low German text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// The Data Grid and the Query Builder repeat the same messages. "Tekens"
// (characters) stands for every count: CLDR has no Low German plural rules.
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Dit Feld mutt utfüllt warrn.',
  validationMin: 'Geev en Weert in, de grötter as oder gliek {0} is.',
  validationMax: 'Geev en Weert in, de lütter as oder gliek {0} is.',
  validationRange: 'Geev en Weert twüschen {0} un {1} in.',
  validationMinLength: 'Geev tominnst {0} Tekens in.',
  validationMaxLength: 'Geev hööchstens {0} Tekens in.',
  validationRangeLength: 'Geev en Weert mit {0} bet {1} Tekens in.',
  validationNumber: 'Geev en güllige Tall in.',
  validationDigits: 'Geev blots Ziffern in.',
  validationEmail: 'Geev en güllige E-Mail-Adress in.',
  validationUrl: 'Geev en güllige URL in.',
  validationDate: 'Geev en güllig Datum in.',
  validationDateIso: 'Geev en güllig Datum (ISO) in.',
  validationCreditcard: 'Geev en güllige Kreditkortennummer in.',
  validationTel: 'Geev en güllige Telefonnummer in.',
  validationPattern: 'Geev en richtigen Weert in.',
  validationValidate: 'Geev en richtigen Weert in.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'baven',
  bottom: 'nerrn',
  start: 'Anfang',
  end: 'Enn',
  topStart: 'baven, Anfang',
  topEnd: 'baven, Enn',
  bottomStart: 'nerrn, Anfang',
  bottomEnd: 'nerrn, Enn',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Tomaken',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nieg Positschoon: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nieg Grött: ${size.width} × ${size.height}`,
  resize: 'Grött ännern',
  resizeEdge: (edge: string): string => `Grött ännern (${EDGES[edge] ?? edge})`,
});
