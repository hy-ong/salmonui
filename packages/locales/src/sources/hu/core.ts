// Hungarian text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'A mező kitöltése kötelező.',
  validationMin: '{0} vagy annál nagyobb értéket adjon meg.',
  validationMax: '{0} vagy annál kisebb értéket adjon meg.',
  validationRange: '{0} és {1} közötti értéket adjon meg.',
  validationMinLength: 'Adjon meg legalább {0} karaktert.',
  validationMaxLength: 'Legfeljebb {0} karaktert adjon meg.',
  validationRangeLength: '{0} és {1} karakter közötti hosszúságú értéket adjon meg.',
  validationNumber: 'Érvényes számot adjon meg.',
  validationDigits: 'Csak számjegyeket adjon meg.',
  validationEmail: 'Érvényes e-mail-címet adjon meg.',
  validationUrl: 'Érvényes URL-címet adjon meg.',
  validationDate: 'Érvényes dátumot adjon meg.',
  validationDateIso: 'Érvényes (ISO formátumú) dátumot adjon meg.',
  validationCreditcard: 'Érvényes hitelkártyaszámot adjon meg.',
  validationTel: 'Érvényes telefonszámot adjon meg.',
  validationPattern: 'Megfelelő értéket adjon meg.',
  validationValidate: 'Megfelelő értéket adjon meg.',
});

// "start" and "end" are logical edges: Hungarian is left to right.
const EDGES: Readonly<Record<string, string>> = {
  top: 'felső szél',
  bottom: 'alsó szél',
  start: 'bal szél',
  end: 'jobb szél',
  topStart: 'bal felső sarok',
  topEnd: 'jobb felső sarok',
  bottomStart: 'bal alsó sarok',
  bottomEnd: 'jobb alsó sarok',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Bezárás',
  moved: (position: { readonly x: number; readonly y: number }): string => `Új hely: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Új méret: ${size.width} × ${size.height}`,
  resize: 'Átméretezés',
  resizeEdge: (edge: string): string => `Átméretezés (${EDGES[edge] ?? edge})`,
});
